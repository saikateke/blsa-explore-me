// This function takes care of ordering categories and pushing into originalTableData
function handleCustomOrderAndPush(
  customOrder,
  categoriesAndCounts,
  categoricalColumn,
  originalTableData,
  results,
  resultsMatchingSearch,
  resultsMatchingCheckboxes,
  resultsMatchingBoth
) {
  // Include domains not already in customOrder
  categoriesAndCounts.forEach((d) => {
    if (!customOrder.includes(d.category)) {
      customOrder.push(d.category);
    }
  });

  // Prioritize categories based on customOrder
  const orderedCategoriesAndCounts = [...categoriesAndCounts];
  orderedCategoriesAndCounts.sort((a, b) => {
    const indexA = customOrder.indexOf(a.category);
    const indexB = customOrder.indexOf(b.category);

    // Categories not in customOrder get sorted last
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    // Categories in customOrder get sorted by their order
    return indexA - indexB;
  });

  // Push into originalTableData
  for (const datum of orderedCategoriesAndCounts) {
    const tableDatum = {
      [categoricalColumn]: datum["category"],
      variables: results[datum["category"]],
      matchingSearch: resultsMatchingSearch[datum["category"]],
      matchingCheckboxes: resultsMatchingCheckboxes[datum["category"]],
      matchingBoth: resultsMatchingBoth[datum["category"]],
    };

    originalTableData.push(tableDatum);
  }
}

export { handleCustomOrderAndPush };
