'use server'

import { prisma } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createRecipe(formData: FormData) {
  const title = formData.get("title") as string
  const ingredients = formData.get("ingredients") as string
  const instructions = formData.get("instructions") as string

  await prisma.recipe.create({
    data: {
      title,
      ingredients,
      instructions,
    },
  })

  revalidatePath("/recipes")
  redirect("/recipes")
}

export async function updateRecipe(id: number, formData: FormData) {
  const title = formData.get("title") as string
  const ingredients = formData.get("ingredients") as string
  const instructions = formData.get("instructions") as string

  await prisma.recipe.update({
    where: { id },
    data: {
      title,
      ingredients,
      instructions,
    },
  })

  revalidatePath("/recipes")
  revalidatePath(`/recipes/${id}`)
  redirect(`/recipes/${id}`)
}

export async function deleteRecipe(id: number) {
  await prisma.recipe.delete({
    where: { id },
  });
  
  revalidatePath("/recipes");
  
  redirect("/recipes");
}