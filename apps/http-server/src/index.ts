import { prisma } from "@repo/db/client";
//@ts-ignore
import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req: express.Request, res: express.Response) => {
  res.send("Hello World!");
});
app.post("/users", async (req: express.Request, res: express.Response) => {
  const { name, email, address } = req.body;
  try {
    const user = await prisma.user.create({
      data: {
        name,
        email,
        address,
      },
    });
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});

app.listen(4000);
