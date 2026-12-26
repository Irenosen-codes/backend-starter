export function dedupe<T>(list: T[]): T[] {
  // create an empty list to hold items without repeats
  const newList: T[] = []

  // go through each item in the original list
  for (const item of list) {
    // check if the item is not already inside newList
    if (newList.includes(item) === false) {
      // push the item into newList if it has not appeared before
      newList.push(item)
    }
  }

  // return the new list without repeated items
  return newList
}
