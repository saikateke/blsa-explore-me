const getIdsOfItemsMatchingSearchResults = (
  idsToCheck,
  filteredIdsBasedOnCheckboxes,
  filteredIdsBasedOnSearchBox,
  filteredIdsBasedOnPrecisionSearch,
  advancedSearchOn
) => {
  // Find the intersection of the ids from search and ids from checkbox

  let filteredBySearchAndCheckbox;

  if (advancedSearchOn) {
    const filteredBySearch = idsToCheck.filter((d) =>
      filteredIdsBasedOnPrecisionSearch.includes(d)
    );

    filteredBySearchAndCheckbox = filteredBySearch.filter((d) =>
      filteredIdsBasedOnCheckboxes.includes(d)
    );
  } else {
    const filteredBySearch = idsToCheck.filter((d) =>
      filteredIdsBasedOnSearchBox.includes(d)
    );

    filteredBySearchAndCheckbox = filteredBySearch.filter((d) =>
      filteredIdsBasedOnCheckboxes.includes(d)
    );
  }

  return filteredBySearchAndCheckbox;
};

export { getIdsOfItemsMatchingSearchResults };
