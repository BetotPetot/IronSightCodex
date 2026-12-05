
export function filterCollections(
    collections,
    searchTerm,
    selectedCategory
) {
    const searchValue = searchTerm.toLowerCase()

    return collections.filter((item) => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchValue) ||
            item.origin.toLowerCase().includes(searchValue)

        const matchesCategory =
            selectedCategory === 'All' ||
            item.category === selectedCategory

        return matchesSearch && matchesCategory
    })
}
