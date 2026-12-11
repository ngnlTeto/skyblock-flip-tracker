import type { ItemsResponse, SkyblockItem } from '#lib/types/api.js';
import { instaFetch } from '#lib/utils.js';

export async function getItems(): Promise<Map<string, string>> {
	const itemsResponse: ItemsResponse = await instaFetch('https://api.hypixel.net/v2/resources/skyblock/items');
	return new Map(itemsResponse.items.map((i: SkyblockItem) => [i.id, i.name]));
}
