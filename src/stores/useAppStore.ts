import { create } from "zustand";
import {devtools} from 'zustand/middleware'
import { createRecipeSlice,type RecipesSliceType } from "./recipeSlice";
import { type FavoritiesSliceType,createFavoritesSlice } from "./favoritesSlice";
import { createNotificationSlice, type NotificationSliceType } from "./notificationSlice";
import { createAISlice, type AISliceType } from "./aiSlice";

export const useAppStore =create<RecipesSliceType & FavoritiesSliceType & NotificationSliceType & AISliceType >()(devtools((...a)=>({
    ...createRecipeSlice(...a),
    ...createFavoritesSlice(...a),
    ...createNotificationSlice(...a),
    ...createAISlice(...a)
})))



