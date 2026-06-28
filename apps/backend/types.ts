import z from "zod"

export const CreateAvatarSchema = z.object ({
    name: z.string(),
    images:z.array(z.string())
})