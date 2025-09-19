export default class OptionService {
  getSortOptions() {
    const defaultSort = {
      key: null,
      label: 'Aucun',
    }
    const sortByHighestRating = {
      key: 'rating',
      order: 1,
      label: 'Note la plus haute',
    }
    const sortByLowestRating = {
      key: sortByHighestRating.key,
      order: -1,
      label: 'Note la plus basse',
    }
    const sortByHighestPrice = {
      key: 'price_range',
      order: 1,
      label: 'Plus cher',
    }
    const sortByLowestPrice = {
      key: sortByHighestPrice.key,
      order: -1,
      label: 'Moins cher',
    }

    return [
      defaultSort,
      sortByHighestRating,
      sortByLowestRating,
      sortByHighestPrice,
      sortByLowestPrice,
    ]
  }
}
