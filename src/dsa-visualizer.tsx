import React, { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, FastForward, Rewind, SkipForward } from 'lucide-react';

const DSAVisualizer = () => {
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(8);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);
  const [speed, setSpeed] = useState(50);
  const [comparing, setComparing] = useState([]);
  const [swapping, setSwapping] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [currentStep, setCurrentStep] = useState('');
  const [animatingElements, setAnimatingElements] = useState({});

  const algorithms = [
    { key: 'bubble', name: 'Bubble Sort', color: 'bg-blue-500', description: 'Compares adjacent elements and swaps them if they are in wrong order' },
    { key: 'selection', name: 'Selection Sort', color: 'bg-green-500', description: 'Finds minimum element and places it at the beginning' },
    { key: 'insertion', name: 'Insertion Sort', color: 'bg-purple-500', description: 'Builds sorted array one element at a time' },
    { key: 'merge', name: 'Merge Sort', color: 'bg-orange-500', description: 'Divides array and merges sorted subarrays' },
    { key: 'quick', name: 'Quick Sort', color: 'bg-red-500', description: 'Picks pivot and partitions array around it' },
    { key: 'heap', name: 'Heap Sort', color: 'bg-indigo-500', description: 'Uses heap data structure to sort elements' }
  ];

  // Generate random array
  const generateArray = useCallback(() => {
    const newArray = Array.from({ length: arraySize }, () => 
      Math.floor(Math.random() * 99) + 1
    );
    setArray(newArray);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setCurrentStep('Click an algorithm to start sorting');
    setIsPlaying(false);
    setAnimatingElements({});
  }, [arraySize]);

  useEffect(() => {
    generateArray();
  }, [generateArray]);

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const animateSwap = async (i, j) => {
    if (!isPlaying) return;
    
    // Step 1: Both elements float up
    setAnimatingElements({ [i]: 'float-up', [j]: 'float-up' });
    await sleep(300);
    
    if (!isPlaying) return;
    
    // Step 2: Elements cross each other
    setAnimatingElements({ [i]: 'cross-right', [j]: 'cross-left' });
    await sleep(300);
    
    if (!isPlaying) return;
    
    // Step 3: Elements float down
    setAnimatingElements({ [i]: 'float-down', [j]: 'float-down' });
    await sleep(300);
    
    // Step 4: Clear animation
    setAnimatingElements({});
  };

  // Bubble Sort
  const bubbleSort = async () => {
    const arr = [...array];
    const n = arr.length;
    setCurrentStep('Starting Bubble Sort - comparing adjacent elements');
    
    for (let i = 0; i < n - 1 && isPlaying; i++) {
      setCurrentStep(`Pass ${i + 1}: Moving largest unsorted element to its position`);
      
      for (let j = 0; j < n - i - 1 && isPlaying; j++) {
        setCurrentStep(`Comparing elements at positions ${j} and ${j + 1}: ${arr[j]} and ${arr[j + 1]}`);
        setComparing([j, j + 1]);
        await sleep(Math.max(200, 800 - speed * 8));
        
        if (!isPlaying) return;
        
        if (arr[j] > arr[j + 1]) {
          setCurrentStep(`${arr[j]} > ${arr[j + 1]}, swapping them`);
          setSwapping([j, j + 1]);
          
          // Animate the swap
          await animateSwap(j, j + 1);
          
          if (!isPlaying) return;
          
          // Actually swap the values
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          
          await sleep(Math.max(100, 400 - speed * 4));
        } else {
          setCurrentStep(`${arr[j]} ≤ ${arr[j + 1]}, no swap needed`);
        }
        
        if (!isPlaying) return;
        setSwapping([]);
        setComparing([]);
      }
      
      if (!isPlaying) return;
      setSorted(prev => [...prev, n - 1 - i]);
      setCurrentStep(`Element at position ${n - 1 - i} is now in its correct position`);
      await sleep(Math.max(100, 400 - speed * 4));
    }
    
    if (isPlaying) {
      setSorted(Array.from({ length: n }, (_, i) => i));
      setComparing([]);
      setSwapping([]);
      setCurrentStep('Bubble Sort completed! Array is now sorted.');
    }
  };

  // Selection Sort
  const selectionSort = async () => {
    const arr = [...array];
    const n = arr.length;
    setCurrentStep('Starting Selection Sort - finding minimum elements');
    
    for (let i = 0; i < n - 1 && isPlaying; i++) {
      let minIdx = i;
      setCurrentStep(`Finding minimum element in unsorted portion (positions ${i} to ${n-1})`);
      setComparing([i]);
      await sleep(Math.max(200, 800 - speed * 8));
      
      for (let j = i + 1; j < n && isPlaying; j++) {
        setCurrentStep(`Comparing ${arr[j]} with current minimum ${arr[minIdx]}`);
        setComparing([i, j, minIdx]);
        await sleep(Math.max(200, 800 - speed * 8));
        
        if (!isPlaying) return;
        
        if (arr[j] < arr[minIdx]) {
          minIdx = j;
          setCurrentStep(`Found new minimum: ${arr[j]} at position ${j}`);
        }
      }
      
      if (!isPlaying) return;
      
      if (minIdx !== i) {
        setCurrentStep(`Swapping minimum element ${arr[minIdx]} with element at position ${i}`);
        setSwapping([i, minIdx]);
        
        // Animate the swap
        await animateSwap(i, minIdx);
        
        if (!isPlaying) return;
        
        // Actually swap the values
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        setArray([...arr]);
        
        await sleep(Math.max(100, 400 - speed * 4));
      }
      
      if (!isPlaying) return;
      setSorted(prev => [...prev, i]);
      setCurrentStep(`Position ${i} is now sorted with value ${arr[i]}`);
      setComparing([]);
      setSwapping([]);
      await sleep(Math.max(100, 400 - speed * 4));
    }
    
    if (isPlaying) {
      setSorted(Array.from({ length: n }, (_, i) => i));
      setComparing([]);
      setSwapping([]);
      setCurrentStep('Selection Sort completed! Array is now sorted.');
    }
  };

  // Insertion Sort
  const insertionSort = async () => {
    const arr = [...array];
    const n = arr.length;
    setCurrentStep('Starting Insertion Sort - building sorted portion one element at a time');
    setSorted([0]);
    await sleep(Math.max(200, 800 - speed * 8));
    
    for (let i = 1; i < n; i++) {
      if (!isPlaying) return;
      let key = arr[i];
      let j = i - 1;
      
      setCurrentStep(`Inserting element ${key} at position ${i} into sorted portion`);
      setComparing([i]);
      await sleep(Math.max(200, 800 - speed * 8));
      
      while (j >= 0 && arr[j] > key) {
        if (!isPlaying) return;
        
        setCurrentStep(`${arr[j]} > ${key}, shifting ${arr[j]} to the right`);
        setComparing([j, j + 1]);
        setSwapping([j, j + 1]);
        
        // Animate the shift
        await animateSwap(j, j + 1);
        
        arr[j + 1] = arr[j];
        setArray([...arr]);
        
        await sleep(Math.max(100, 400 - speed * 4));
        j--;
      }
      
      arr[j + 1] = key;
      setArray([...arr]);
      setSorted(prev => [...prev, i]);
      setSwapping([]);
      setComparing([]);
      setCurrentStep(`Inserted ${key} at position ${j + 1}. Sorted portion now has ${i + 1} elements`);
      await sleep(Math.max(100, 400 - speed * 4));
    }
    
    setComparing([]);
    setSwapping([]);
    setCurrentStep('Insertion Sort completed! Array is now sorted.');
  };

  // Quick Sort
  const quickSort = async (arr = null, low = 0, high = null) => {
    if (arr === null) {
      arr = [...array];
      high = arr.length - 1;
      setCurrentStep('Starting Quick Sort - divide and conquer approach');
    }
    
    if (low < high) {
      if (!isPlaying) return;
      
      setCurrentStep(`Partitioning subarray from index ${low} to ${high}`);
      const pi = await partition(arr, low, high);
      if (!isPlaying) return;
      
      setCurrentStep(`Pivot ${arr[pi]} is in correct position. Sorting left and right subarrays`);
      await quickSort(arr, low, pi - 1);
      if (!isPlaying) return;
      await quickSort(arr, pi + 1, high);
    }
    
    if (low === 0 && high === array.length - 1) {
      setSorted(Array.from({ length: arr.length }, (_, i) => i));
      setComparing([]);
      setSwapping([]);
      setCurrentStep('Quick Sort completed! Array is now sorted.');
    }
  };

  const partition = async (arr, low, high) => {
    const pivot = arr[high];
    let i = low - 1;
    
    setCurrentStep(`Using ${pivot} as pivot. Partitioning elements around it`);
    
    for (let j = low; j < high; j++) {
      if (!isPlaying) return i + 1;
      
      setCurrentStep(`Comparing ${arr[j]} with pivot ${pivot}`);
      setComparing([j, high]);
      await sleep(Math.max(200, 800 - speed * 8));
      
      if (arr[j] < pivot) {
        i++;
        setCurrentStep(`${arr[j]} < ${pivot}, moving to left partition`);
        if (i !== j) {
          setSwapping([i, j]);
          
          // Animate the swap
          await animateSwap(i, j);
          
          [arr[i], arr[j]] = [arr[j], arr[i]];
          setArray([...arr]);
          
          await sleep(Math.max(100, 400 - speed * 4));
        }
      }
    }
    
    setCurrentStep(`Placing pivot ${pivot} in its correct position`);
    setSwapping([i + 1, high]);
    
    // Animate the swap
    await animateSwap(i + 1, high);
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    
    setSwapping([]);
    setComparing([]);
    await sleep(Math.max(100, 400 - speed * 4));
    
    return i + 1;
  };

  // Merge Sort
  const mergeSort = async (arr = null, left = 0, right = null) => {
    if (arr === null) {
      arr = [...array];
      right = arr.length - 1;
      setCurrentStep('Starting Merge Sort - divide and conquer approach');
    }
    
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      
      setCurrentStep(`Dividing array from ${left} to ${right} at position ${mid}`);
      await mergeSort(arr, left, mid);
      if (!isPlaying) return;
      await mergeSort(arr, mid + 1, right);
      if (!isPlaying) return;
      await merge(arr, left, mid, right);
    }
    
    if (left === 0 && right === array.length - 1) {
      setSorted(Array.from({ length: arr.length }, (_, i) => i));
      setComparing([]);
      setSwapping([]);
      setCurrentStep('Merge Sort completed! Array is now sorted.');
    }
  };

  const merge = async (arr, left, mid, right) => {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    
    setCurrentStep(`Merging subarrays [${leftArr.join(', ')}] and [${rightArr.join(', ')}]`);
    
    let i = 0, j = 0, k = left;
    
    while (i < leftArr.length && j < rightArr.length) {
      if (!isPlaying) return;
      
      setCurrentStep(`Comparing ${leftArr[i]} and ${rightArr[j]}`);
      setComparing([k]);
      await sleep(Math.max(200, 800 - speed * 8));
      
      if (leftArr[i] <= rightArr[j]) {
        setCurrentStep(`${leftArr[i]} ≤ ${rightArr[j]}, placing ${leftArr[i]} at position ${k}`);
        arr[k] = leftArr[i];
        i++;
      } else {
        setCurrentStep(`${leftArr[i]} > ${rightArr[j]}, placing ${rightArr[j]} at position ${k}`);
        arr[k] = rightArr[j];
        j++;
      }
      setArray([...arr]);
      k++;
    }
    
    while (i < leftArr.length) {
      if (!isPlaying) return;
      setCurrentStep(`Copying remaining element ${leftArr[i]} to position ${k}`);
      arr[k] = leftArr[i];
      setArray([...arr]);
      i++;
      k++;
      await sleep(Math.max(100, 400 - speed * 4));
    }
    
    while (j < rightArr.length) {
      if (!isPlaying) return;
      setCurrentStep(`Copying remaining element ${rightArr[j]} to position ${k}`);
      arr[k] = rightArr[j];
      setArray([...arr]);
      j++;
      k++;
      await sleep(Math.max(100, 400 - speed * 4));
    }
    
    setComparing([]);
  };

  // Heap Sort
  const heapSort = async () => {
    const arr = [...array];
    const n = arr.length;
    setCurrentStep('Starting Heap Sort - building max heap');
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      await heapify(arr, n, i);
      if (!isPlaying) return;
    }
    
    setCurrentStep('Max heap built. Now extracting elements one by one');
    
    // Extract elements from heap
    for (let i = n - 1; i > 0; i--) {
      if (!isPlaying) return;
      
      setCurrentStep(`Moving largest element ${arr[0]} to position ${i}`);
      setSwapping([0, i]);
      
      // Animate the swap
      await animateSwap(0, i);
      
      [arr[0], arr[i]] = [arr[i], arr[0]];
      setArray([...arr]);
      
      setSorted(prev => [...prev, i]);
      setCurrentStep(`Heapifying remaining elements (0 to ${i-1})`);
      await heapify(arr, i, 0);
    }
    
    setSorted(Array.from({ length: n }, (_, i) => i));
    setComparing([]);
    setSwapping([]);
    setCurrentStep('Heap Sort completed! Array is now sorted.');
  };

  const heapify = async (arr, n, i) => {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n) {
      setComparing([largest, left]);
      await sleep(Math.max(100, 400 - speed * 4));
      if (arr[left] > arr[largest]) {
        largest = left;
      }
    }
    
    if (right < n) {
      setComparing([largest, right]);
      await sleep(Math.max(100, 400 - speed * 4));
      if (arr[right] > arr[largest]) {
        largest = right;
      }
    }
    
    if (largest !== i) {
      setSwapping([i, largest]);
      
      // Animate the swap
      await animateSwap(i, largest);
      
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      setArray([...arr]);
      
      if (!isPlaying) return;
      await heapify(arr, n, largest);
    }
    
    setComparing([]);
    setSwapping([]);
  };

  const startSorting = async () => {
    if (!selectedAlgorithm) return;
    
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    
    setIsPlaying(true);
    
    // Reset states
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setAnimatingElements({});
    
    try {
      switch (selectedAlgorithm) {
        case 'bubble':
          await bubbleSort();
          break;
        case 'selection':
          await selectionSort();
          break;
        case 'insertion':
          await insertionSort();
          break;
        case 'merge':
          await mergeSort();
          break;
        case 'quick':
          await quickSort();
          break;
        case 'heap':
          await heapSort();
          break;
      }
    } catch (error) {
      console.log('Sorting stopped');
    }
    
    setIsPlaying(false);
  };

  const getNumberClass = (index) => {
    let baseClass = "relative w-16 h-16 flex items-center justify-center text-lg font-bold rounded-lg border-2 transition-all duration-500 cursor-pointer ";
    
    // Color based on state
    if (sorted.includes(index)) {
      baseClass += "bg-green-100 border-green-500 text-green-800 shadow-md ";
    } else if (swapping.includes(index)) {
      baseClass += "bg-red-100 border-red-500 text-red-800 shadow-lg ";
    } else if (comparing.includes(index)) {
      baseClass += "bg-yellow-100 border-yellow-500 text-yellow-800 shadow-md ";
    } else {
      baseClass += "bg-gray-100 border-gray-400 text-gray-800 ";
    }

    // Animation states
    if (animatingElements[index] === 'float-up') {
      baseClass += "transform -translate-y-20 scale-125 shadow-2xl z-50 rotate-3 ";
    } else if (animatingElements[index] === 'cross-right') {
      baseClass += "transform -translate-y-20 translate-x-24 scale-125 shadow-2xl z-50 rotate-12 ";
    } else if (animatingElements[index] === 'cross-left') {
      baseClass += "transform -translate-y-20 -translate-x-24 scale-125 shadow-2xl z-50 -rotate-12 ";
    } else if (animatingElements[index] === 'float-down') {
      baseClass += "transform translate-y-2 scale-110 shadow-lg rotate-1 ";
    }

    return baseClass;
  };

  const selectedAlgo = algorithms.find(algo => algo.key === selectedAlgorithm);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          DSA Sorting Visualizer
        </h1>
        <p className="text-center text-gray-600 mb-8 text-lg">
          Interactive visualization of sorting algorithms with floating animations
        </p>
        
        {/* Algorithm Selection */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Choose Sorting Algorithm</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {algorithms.map((algo) => (
              <button
                key={algo.key}
                onClick={() => {
                  setSelectedAlgorithm(algo.key);
                  setIsPlaying(false);
                  setSorted([]);
                  setComparing([]);
                  setSwapping([]);
                  setAnimatingElements({});
                  setCurrentStep(`Selected ${algo.name}. Click Start to begin sorting.`);
                }}
                disabled={isPlaying}
                className={`p-4 rounded-lg border-2 transition-all duration-300 text-left hover:shadow-md disabled:opacity-50 ${
                  selectedAlgorithm === algo.key
                    ? `${algo.color} text-white border-transparent shadow-md transform scale-105`
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
                }`}
              >
                <h3 className="font-semibold text-lg mb-1">{algo.name}</h3>
                <p className={`text-sm ${selectedAlgorithm === algo.key ? 'text-white opacity-90' : 'text-gray-500'}`}>
                  {algo.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Controls */}
        {selectedAlgorithm && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <button
                onClick={startSorting}
                disabled={!selectedAlgorithm}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedAlgorithm
                    ? `${selectedAlgo.color} text-white hover:opacity-90 shadow-md hover:shadow-lg transform hover:scale-105`
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                {isPlaying ? 'Pause Sorting' : 'Start Sorting'}
              </button>
              
              <button
                onClick={generateArray}
                disabled={isPlaying}
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transform hover:scale-105"
              >
                <RotateCcw size={20} />
                Generate New Array
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Array Size: {arraySize}
                </label>
                <input
                  type="range"
                  min="5"
                  max="12"
                  value={arraySize}
                  onChange={(e) => setArraySize(parseInt(e.target.value))}
                  disabled={isPlaying}
                  className="w-full accent-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-700">
                  Animation Speed: {speed}%
                </label>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={speed}
                  onChange={(e) => setSpeed(parseInt(e.target.value))}
                  className="w-full accent-purple-500"
                />
              </div>
            </div>
          </div>
        )}

        {/* Current Step Display */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-2 text-gray-800">Current Step:</h3>
          <p className="text-gray-700 bg-gray-50 p-4 rounded-lg border-l-4 border-blue-500 min-h-[60px] flex items-center">
            {currentStep}
          </p>
        </div>

        {/* Array Visualization */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div className="flex flex-wrap justify-center gap-4 min-h-[120px] items-center">
            {array.map((value, index) => (
              <div
                key={`${index}-${value}`}
                className={getNumberClass(index)}
              >
                {value}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Legend</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-100 border-2 border-gray-400 rounded"></div>
              <span className="text-sm text-gray-700">Unsorted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-yellow-100 border-2 border-yellow-500 rounded"></div>
              <span className="text-sm text-gray-700">Comparing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-red-100 border-2 border-red-500 rounded"></div>
              <span className="text-sm text-gray-700">Swapping</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-100 border-2 border-green-500 rounded"></div>
              <span className="text-sm text-gray-700">Sorted</span>
            </div>
          </div>
        </div>

        {/* Algorithm Complexity */}
        {selectedAlgorithm && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              {selectedAlgo.name} - Time Complexity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="text-center">
                <h4 className="font-medium text-green-600 mb-2">Best Case</h4>
                <div className="bg-green-50 p-3 rounded-lg">
                  {selectedAlgorithm === 'bubble' && 'O(n)'}
                  {selectedAlgorithm === 'selection' && 'O(n²)'}
                  {selectedAlgorithm === 'insertion' && 'O(n)'}
                  {selectedAlgorithm === 'merge' && 'O(n log n)'}
                  {selectedAlgorithm === 'quick' && 'O(n log n)'}
                  {selectedAlgorithm === 'heap' && 'O(n log n)'}
                </div>
              </div>
              <div className="text-center">
                <h4 className="font-medium text-yellow-600 mb-2">Average Case</h4>
                <div className="bg-yellow-50 p-3 rounded-lg">
                  {(selectedAlgorithm === 'bubble' || selectedAlgorithm === 'selection' || selectedAlgorithm === 'insertion') && 'O(n²)'}
                  {(selectedAlgorithm === 'merge' || selectedAlgorithm === 'quick' || selectedAlgorithm === 'heap') && 'O(n log n)'}
                </div>
              </div>
              <div className="text-center">
                <h4 className="font-medium text-red-600 mb-2">Worst Case</h4>
                <div className="bg-red-50 p-3 rounded-lg">
                  {(selectedAlgorithm === 'bubble' || selectedAlgorithm === 'selection' || selectedAlgorithm === 'insertion') && 'O(n²)'}
                  {selectedAlgorithm === 'merge' && 'O(n log n)'}
                  {selectedAlgorithm === 'quick' && 'O(n²)'}
                  {selectedAlgorithm === 'heap' && 'O(n log n)'}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DSAVisualizer;