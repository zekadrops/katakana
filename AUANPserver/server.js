
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());


const Database = []



app.post('/register', (req, res) => {

  const { user, password } = req.body;
  const compiledUser = {
    user,
    password,
  }

  Database.push(compiledUser);
  console.log("Register Succesfully", compiledUser);

  res.json({ status: 'ok' })

})

app.get('/register', (req, res) => {
  res.json({ database: Database })
})

app.get('/main', async (req, res) => {
  try {
    const response = await fetch('https://api.mangadex.org/manga?limit=100');
    const data = await response.json();

    const mangasWithTitles = await Promise.all(
      data.data
        .filter(manga => manga.attributes.title && manga.attributes.title.en) 
        .map(async (manga) => {
          const coverRel = manga.relationships.find(rel => rel.type === "cover_art");

          let coverUrl = null;
          if (coverRel) {
            const coverRes = await fetch(`https://api.mangadex.org/cover/${coverRel.id}`);
            const coverData = await coverRes.json();
            const fileName = coverData.data.attributes.fileName;
            coverUrl = `https://uploads.mangadex.org/covers/${manga.id}/${fileName}`;
          }

          return {
            id: manga.id,
            title: manga.attributes.title.en,
            description: manga.attributes.description?.en || "",
            status: manga.attributes.status,
            cover: coverUrl
          };
        })
    );

    res.json({ datas: mangasWithTitles });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch MangaDex" });
  }
});



app.get('/popular', async (req, res) => {

  try {

    const response = await fetch('https://api.mangadex.org/manga?limit=10&order[followedCount]=desc');
    const data = await response.json();
    const mangasWithCovers = await Promise.all(
      data.data.map(async (manga) => {
        const coverRel = manga.relationships.find(
          (rel) => rel.type === "cover_art"
        );
        if (!coverRel) {
          return { ...manga, cover: null };
        }
        const coverRes = await fetch(
          `https://api.mangadex.org/cover/${coverRel.id}`
        );
        const coverData = await coverRes.json();
        const fileName = coverData.data.attributes.fileName;
        const coverUrl = `https://uploads.mangadex.org/covers/${manga.id}/${fileName}`;
        return {
          id: manga.id,
          title: manga.attributes.title.en,
          description: manga.attributes.description.en,
          status: manga.attributes.status,
          cover: coverUrl
        };
      })
    );

    res.json({ datas: mangasWithCovers });

  } catch (error) {

    console.error(error);
    res.status(500).json({ error: "Failed to fetch MangaDex" });

  }
})


app.get("/chapter-panels/:id", async (req, res) => {
  try {
    const chapterId = req.params.id;

    const response = await fetch(
      `https://api.mangadex.org/at-home/server/${chapterId}`
    );
    const data = await response.json();

    const baseUrl = data.baseUrl;
    const hash = data.chapter.hash;
    const pages = data.chapter.data.map(
      file => `${baseUrl}/data/${hash}/${file}`
    );

    res.json({ pages });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/search/:title", async (req, res) => {
  try {
    const title = req.params.title;

    const response = await fetch(
      `https://api.mangadex.org/manga?title=${encodeURIComponent(title)}&limit=20`
    );

    const data = await response.json();

    const mangasWithCovers = await Promise.all(
      data.data.map(async (manga) => {
        const coverRel = manga.relationships.find(r => r.type === "cover_art");
        let cover = null;

        if (coverRel) {
          const coverRes = await fetch(
            `https://api.mangadex.org/cover/${coverRel.id}`
          );
          const coverData = await coverRes.json();
          const fileName = coverData.data.attributes.fileName;
          cover = `https://uploads.mangadex.org/covers/${manga.id}/${fileName}`;
        }

        return {
          id: manga.id,
          title: manga.attributes.title.en || "Untitled",
          cover
        };
      })
    );

    res.json({ datas: mangasWithCovers });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




app.listen(3000, console.log("We are live at PORT 3000"))

