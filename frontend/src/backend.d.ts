import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CommunityDrink {
    id: bigint;
    creator: Principal;
    name: string;
    description?: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    /**
     * / Add a new community drink. Requires authenticated user.
     */
    addCommunityDrink(name: string, description: string | null): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    /**
     * / Retrieve a specific community drink. Public read — no auth required.
     */
    getCommunityDrink(drinkId: bigint): Promise<CommunityDrink | null>;
    /**
     * / Retrieve all ratings for a given drink (for community aggregate).
     * / Public read — no auth required.
     */
    getDrinkRatings(drinkId: bigint): Promise<Array<[Principal, bigint]>>;
    /**
     * / Retrieve the calling user's own rating for a drink. Requires authenticated user.
     */
    getMyRating(drinkId: bigint): Promise<bigint | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    /**
     * / List all community drinks. Public read — no auth required.
     */
    listCommunityDrinks(): Promise<Array<CommunityDrink>>;
    /**
     * / Submit or update the caller's rating for a drink. Requires authenticated user.
     */
    rateDrink(drinkId: bigint, rating: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
