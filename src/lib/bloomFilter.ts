// /lib/bloomFilter.ts
import { BloomFilter } from 'bloom-filters';

let bloom: BloomFilter;

export function initializeBloomFilter(existingUsernames: string[]) {
    // (n = expected number of items, p = acceptable false positive rate)
    try {
        bloom = BloomFilter.create(existingUsernames.length * 2, 0.01);

        existingUsernames.forEach((username) => bloom!.add(username));
        console.log("Bloom filter initialized with usernames", bloom);
    } catch (error) {
        console.error("Error initializing bloom filter:", error);
    }

}

export function mightExist(username: string): boolean {
    if (!bloom) return false; // If not initialized
    return bloom.has(username);
}

export function addToBloom(username: string) {
    if (bloom) bloom.add(username);
}
