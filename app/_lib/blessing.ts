/* Shapes and limits shared by the blessings wall (browser) and its API (server). */

export type Blessing = { id: string; name: string; message: string; at: number };

/** Why a blessing was not saved or the wall could not load. Each has a message in the dictionaries. */
export type BlessingError = "invalid" | "link" | "slow" | "unavailable" | "load";

export const NAME_MAX = 60;
export const MESSAGE_MAX = 300;
