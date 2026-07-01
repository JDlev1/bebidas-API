import React, { useEffect, useMemo, useState, type ChangeEvent ,type SubmitEvent} from 'react'
import {Link, NavLink,useLocation} from 'react-router-dom'
import { useAppStore } from '../stores/useAppStore'
import { ca } from 'zod/locales'

export default function Header() {

    const [searchFilter,setSearchFilter]= useState({
        ingredient: '',
        category: ''
    })
    const {pathname}= useLocation()
    const isHome= useMemo(()=> pathname === '/',[pathname])
    const fetchCategotires = useAppStore(state=>state.fetchCategotires)
    const categories = useAppStore(state=>state.categories)
    const searchRecipes = useAppStore(state=>state.searchRecipes)
    const showNotification= useAppStore(state=>state.showNotification)
    
    useEffect(()=>{
        fetchCategotires()
    },[])

    const handleChange=(e:ChangeEvent<HTMLInputElement > | ChangeEvent<HTMLSelectElement >)=>{
        setSearchFilter({
            ...searchFilter,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = (e:SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

        //validar
        if(Object.values(searchFilter).includes('')){
            console.log('todos los campos son obligatorios')
            showNotification({
                text:'Todos los campos son obligatorios',
                error: true
            })

            return
        }
        //consultar las recetas
        searchRecipes(searchFilter)
        
    }

  return (
    <header className= {isHome ? 'bg-[url(/bg.jpg)] bg-cover bg-center bg-no-repeat':'bg-slate-800'}>
        <div className='mx-auto container px-5 py-16'>
            <div className='flex justify-between items-center'>
                <div>
                    <img className='w-32' src="/logo.svg" alt="logotipo" />
                </div>
                <nav className='flex gap-4'>
                    <NavLink to="/" className={({isActive})=> isActive ? 'text-orange-500 uppercase font-bold underline underline-offset-8':'text-white uppercase font-bold'}>Inicio</NavLink>
                    <NavLink to="/favoritos" className={({isActive})=>isActive ?'text-orange-500 uppercase font-bold underline underline-offset-8' :'text-white uppercase font-bold'}>Favoritos</NavLink>
                    <NavLink to="/generateAI" className={({isActive})=>isActive ?'text-orange-500 uppercase font-bold underline underline-offset-8' :'text-white uppercase font-bold'}>Generar con IA</NavLink>
                </nav>
            </div>
            {isHome && (
                <form action="" className='md:w-1/2 2xl:w-1/3 bg-orange-400 my-32 p-10 rounded-lg space-y-6' 
                    onSubmit={handleSubmit}
                    >
                    <div className='space-y-4'>
                        <label htmlFor="ingredient"
                            className='block text-white uppercase font-extrabold text-lg'
                        >Nombre o Ingredientes</label>

                        <input id='ingredient'
                            name="ingredient"
                            type='text'
                            className='p-3 w-full rounded-lg focus:outline-none bg-white' 
                            placeholder='Nombre o Ingrediente. Ej. Vodka, Tequila, Café'
                            onChange={handleChange}
                            value={searchFilter.ingredient}
                         />
                    </div>

                    <div className='space-y-4'>
                        <label htmlFor="category"
                            className='block text-white uppercase font-extrabold text-lg'
                        >Categoria</label>

                        <select id='category'
                        name='category'
                            className='p-3 w-full rounded-lg focus:outline-none bg-white' 
                            onChange={handleChange}
                            value={searchFilter.category}
                         >
                            <option value=''>--- Seleccione  la Categoria---</option>
                            {categories.drinks.map(category=>(
                                <option key={category.strCategory} value={category.strCategory}>{category.strCategory}</option>
                            ))}
                         </select>
                    </div>

                    <input type="submit" value='Buscar Recetas' className='cursor-pointer bg-orange-800 hover:bg-orange-900 text-white font-extrabold w-full p-2 rounded-lg'/>
                </form>
            )}
        </div>
    </header>
  )
}
