"use server";

import { db } from "@/db";
import { articlesTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getPosts(){
    return await db.select().from(articlesTable)
}

export async function getPost(id: string){
    if (!UUID_REGEX.test(id)) return undefined; 
    const [post] = await db
        .select()
        .from(articlesTable)
        .where(eq(articlesTable.id, id))
    return post;

}

export async function createPost(form: FormData){
    await db.insert(articlesTable).values({
        title: String(form.get('title')),
        content: String(form.get('content')),
    });
    redirect('/my-blog');
}

export async function editPost(form: FormData){
    const id = String(form.get('id'));
    await db
        .update(articlesTable)
        .set({
            title: String(form.get('title')),
            content: String(form.get('content')),
        })
        .where(eq(articlesTable.id, id))
    redirect(`/my-blog/${id}`);
}

export async function deletePost(id: string){
    if (UUID_REGEX.test(id)){
      await db.delete(articlesTable).where(eq(articlesTable.id, id))  
    }
    redirect((await headers()).get('referer')?? '/my-blog');
}