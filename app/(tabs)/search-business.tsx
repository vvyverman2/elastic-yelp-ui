import BusinessList from '@/components/display-business';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useSearchClient } from '@/hooks/search';
import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';

export default function Yelp() {
    const [locationInputValue, setLocationInputValue] = useState('');

    const [page, setPage] = useState(0);
    const [locations, setLocations] = useState<any[]>([]);
    const [searchValue, setSearchValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [noResults, setNoResults] = useState('');

    const { searchLocations } = useSearchClient();

    useEffect(() => {
      if (searchValue.length === 0 || page === 0) {
        return;
      }
      (async () => {
         setNoResults('');
        setIsLoading(true);

        const response = await searchLocations(searchValue, page);
        console.log("Search response:", response);
        if (!response || !response.results) {
          setNoResults('No results found.');
          setIsLoading(false);
          return;
        }
        setLocations(p => [...p, ...response.results]);
        setIsLoading(false);
      })();
    }, [page, searchValue]);

    return (
        <ParallaxScrollView
            headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <ThemedView style={styles.titleContainer}>
              <ThemedText type="title">Find Local Business from Yelp!</ThemedText>
              <br />
              <ThemedText type="subtitle">Search for a city, postal code, or state </ThemedText>
          </ThemedView>
          </div>
      
          <label style={{ alignItems: 'center' }} htmlFor="yelp-input"><ThemedText type="subtitle">Search</ThemedText></label>
          <div style={{display:'flex', flexDirection: 'row', gap: 8}}>
            <input
                style={styles.inputContainer}
                id="yelp-input"
                type="text"
                value={locationInputValue}
                onChange={(e) => setLocationInputValue(e.target.value)}
                placeholder="Type a city, postal code, or state "
            />
          
            <button
              style={styles.button}
              onClick={() => {
                if (locationInputValue.trim().length !== 0 && locationInputValue !== searchValue) {
                  // New search
                  setPage(1);
                  setLocations([]);
                  setSearchValue(locationInputValue)
                }
              }}
            >
              Search</button>
          </div>

          { isLoading && <ThemedText>Loading...</ThemedText> }
          { noResults.length > 0 && <ThemedText>{noResults}</ThemedText> }

        { page > 0 && locations.length > 0 && (
          <>
            <BusinessList data={locations} />
            <button style={styles.button} onClick={() => setPage(p => p + 1)}>Load More</button>
          </>
        )}
       </ParallaxScrollView>
    );
}

const styles = StyleSheet.create({
  titleContainer: {
    gap: 8,
    marginBottom: 15,
    // flexDirection: 'column',
    alignItems: 'center',
  },
  inputContainer: {
    // width: '100%',
    // gap: 8,
    marginBottom: 5,
    padding: 10,
    fontSize: 16,
    borderRadius: 4,
    borderColor: '#e4d6c7ff',
    borderWidth: 1,
    maxWidth: 600,
    alignItems: 'center',

  },
  button: {
    backgroundColor: '#1D3D47',
    color: "white",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 40,
    paddingRight: 40,
    borderWidth: 1,
    marginBottom: 5,
     borderRadius: 4,
    // gap: 8,
    fontSize: 16,
    borderColor: "#555",
}
});
