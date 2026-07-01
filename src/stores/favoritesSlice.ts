import { type StateCreator } from 'zustand'
import type { Recipe } from '../types'
import type { JSX } from 'react'
import { createRecipeSlice, type RecipesSliceType } from './recipeSlice'
import { createNotificationSlice, type NotificationSliceType } from './notificationSlice'



export type FavoritiesSliceType = {
    favorites:Recipe[]
    handleClickFavorite:(recipe: Recipe)=>void
    favoriteExists:(id:Recipe['idDrink'])=>boolean
    loadFromStorage: () => void
}

export const createFavoritesSlice:StateCreator<FavoritiesSliceType & RecipesSliceType & NotificationSliceType,[],[], FavoritiesSliceType> = (set,get,api) => ({
    favorites:[],
    handleClickFavorite: (recipe)=>{
        if(get().favorites.some(favorite => favorite.idDrink=== recipe.idDrink)){
            set({
                favorites: get().favorites.filter(favorite=>favorite.idDrink !== recipe.idDrink)
            })
            createNotificationSlice(set,get,api).showNotification({text:'Se elimino de Favoritos',error:false  })
        }else {
            console.log('vacio')
            set({
                favorites:[...get().favorites, recipe]
            })
            createNotificationSlice(set,get,api).showNotification({text:'Se Agrego a Favoritos',error:false  })
        }
        createRecipeSlice(set,get,api).closeModal()
        localStorage.setItem('favorites',JSON.stringify(get().favorites))

    },
    favoriteExists: (id)=>{
        return get().favorites.some(favorite=> favorite.idDrink === id)
    },
    loadFromStorage: () => {
        const storedFavorites= localStorage.getItem('favorites')
        if(storedFavorites){
            set({
                favorites: JSON.parse(storedFavorites)
            })
        }
    }




})

//slice Pattern