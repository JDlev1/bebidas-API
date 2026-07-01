import React from 'react'
import Header from '../components/Header'
import { useMemo } from 'react'
import { useAppStore } from '../stores/useAppStore'
import DrinkCard from '../components/DrinkCard'

export default function FavoritesPage() {

  const favorites=useAppStore(state=>state.favorites)
  const hasFavorites=useMemo(()=> favorites.length,[favorites])

  return (
    <>
      <h1 className=' font-black text-4xl font-bolder uppercase'>Favoritos</h1>

      {hasFavorites ?   (<div className='grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 my-10 gap-10'>
        {favorites.map(drink=>(
          <DrinkCard key={drink.idDrink}
            drink={drink}
          />
        ))}
      </div>) : (<p className='my-10 text-7xl text-slate-600'>Los  Favoritos se Mostraran aqui...</p>)}

    </>
  )
}
