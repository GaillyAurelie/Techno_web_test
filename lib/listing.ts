"use server";

import { db } from "@/db";
import { annonceTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getAnnonces(){
    return await db.select().from(annonceTable)
}

export async function getAnnonce(id: string){
    if (!UUID_REGEX.test(id)) return undefined; 
    const [post] = await db
        .select()
        .from(annonceTable)
        .where(eq(annonceTable.id, id))
    return post;

}

export async function createAnnonce(form: FormData){
    await db.insert(annonceTable).values({
        title: String(form.get('title')),
        description: String(form.get('description')),
        price: Number(form.get('price')),
        date: String(form.get('date')),
    });
    redirect('/listings');
}

export async function editAnnonce(form: FormData){
    const id = String(form.get('id'));
    await db
        .update(annonceTable)
        .set({
            title: String(form.get('title')),
            description: String(form.get('description')),
            price: Number(form.get('price')),
            date: String(form.get('date')),
        })
        .where(eq(annonceTable.id, id))
    redirect(`/listings/${id}`);
}

export async function deleteAnnonce(id: string){
    if (UUID_REGEX.test(id)){
      await db.delete(annonceTable).where(eq(annonceTable.id, id))  
    }
    redirect((await headers()).get('referer')?? '/listings');
}