import settings from "../../../config.json";

import { getIdsOfItemsMatchingSearchResults } from "./getIdsOfItemsMatchingSearchResults";

const { dataSettings } = settings;
const { uid } = dataSettings;

const getFilteredData = (
  rawData,
  filteredIdsBasedOnSearchBox,
  filteredIdsBasedOnCheckboxes,
  filteredIdsBasedOnPrecisionSearch,
  advancedSearchOn,
  viewCartModeOn,
  idsOfObjectsInCart
) => {
  let idsToCheck;

  if (viewCartModeOn) {
    idsToCheck = idsOfObjectsInCart;
  } else {
    idsToCheck = rawData.map((d) => d[uid]);
  }

  const filteredBySearchAndCheckbox = getIdsOfItemsMatchingSearchResults(
    idsToCheck,
    filteredIdsBasedOnCheckboxes,
    filteredIdsBasedOnSearchBox,
    filteredIdsBasedOnPrecisionSearch,
    advancedSearchOn
  );

  const data = rawData.filter((d) =>
    filteredBySearchAndCheckbox.includes(d[uid])
  );

  const idsOfFilteredData = filteredBySearchAndCheckbox;
  const filteredData = data;

  return { idsOfFilteredData, filteredData };
};

export { getFilteredData };
