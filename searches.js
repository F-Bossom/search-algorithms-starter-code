function binarySearch(arr, element) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === element) return mid;
        
        if (arr[mid] < element) {
            left = mid + 1;  // element is in the right half
        } else {
            right = mid - 1; // element is in the left half
        }
    }

    return -1; // not found
}

function recursiveBinarySearch(arr, element, left = 0, right = arr.length - 1) {
    // base case - not found
    if (left > right) return -1;

    let mid = Math.floor((left + right) / 2);

    // base case - found it!
    if (arr[mid] === element) return mid;

    if (arr[mid] < element) {
        return recursiveBinarySearch(arr, element, mid + 1, right); // search right half
    } else {
        return recursiveBinarySearch(arr, element, left, mid - 1);  // search left half
    }
}

module.exports = {
    binarySearch,
    recursiveBinarySearch
}