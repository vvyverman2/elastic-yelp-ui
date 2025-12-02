export const PAGE_SIZE = 100;

const serverUrl = 'http://localhost:4000';

const SEARCH_REVIEWS = 'search-reviews';
const SEARCH_LOCATIONS = 'search-location';


export const useSearchClient = () => {
    const search =  async (value: string, page: number, endpoint: string) => {
        const searchResult = await fetch(`${serverUrl}/${endpoint}`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                query: value,
                page: page,
                size: PAGE_SIZE,
            })
        });
        try {
            return await searchResult.json();
        } catch (error) {
            console.error("Error fetching locations:", error);
        }
        return [];
    }


    const searchLocations = async (value: string, page: number) => {
        return await search(value, page, SEARCH_LOCATIONS);
    }

    const searchReviews = async (value: string, page: number) => {
        return await search(value, page, SEARCH_REVIEWS);
    }

    return { searchLocations, searchReviews };
}