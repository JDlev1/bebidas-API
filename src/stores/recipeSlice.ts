import type { StateCreator } from "zustand"
import { getCategories, getRecipeById, getRecipes } from "../services/RecipeService"
import type { Categories, Drink, Drinks, Recipe, SearchFilter } from "../types"
import type { FavoritiesSliceType } from "./favoritesSlice"



export type RecipesSliceType={
    categories:Categories
    drinks:Drinks
    selectedRecipe: Recipe
    modal:boolean
    fetchCategotires: () => Promise<void>
    searchRecipes: (searchFilters:SearchFilter) => Promise<void>
    selectRecipe: (id:Drink['idDrink']) => Promise<void>
    closeModal:()=>void
}

export const createRecipeSlice:StateCreator<RecipesSliceType & FavoritiesSliceType,[],[],RecipesSliceType>=(set)=>({
    categories:{
        drinks:[]
    },
    drinks:{
        drinks:[]
    },
    selectedRecipe:{} as Recipe,
    fetchCategotires:async ()=>{
        const categories= await getCategories()
        set({
            categories
        })
    },
    modal:false,
    searchRecipes: async (filters)=>{
        const drinks= await getRecipes(filters)
        set({
            drinks
        })
    },
    selectRecipe:async (id)=>{
        const selectedRecipe= await getRecipeById(id)
        set({
            selectedRecipe,
            modal:true,
        })
    },
    closeModal:()=>{
        set({
            modal:false,
            selectedRecipe:{} as Recipe
        })
    }
})