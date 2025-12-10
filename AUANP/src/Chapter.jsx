import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import './chapter.css';
import icon from './assets/icons.png';

function Chapters() {

  const { chapterId, mangaId } = useParams(); // ✅ BOTH IDS
  const navigate = useNavigate();

  const [pages, setPages] = useState([]);
  const [chapterList, setChapterList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentChapter, setCurrentChapter] = useState(null);

  // ✅ FETCH CHAPTERS OF THIS MANGA ONLY
  useEffect(() => {
    async function fetchChapters() {
      try {
        const res = await fetch(
          `https://api.mangadex.org/chapter?manga=${mangaId}&translatedLanguage[]=en&limit=500`
        );
        const data = await res.json();

        const sorted = data.data.sort(
          (a, b) => Number(a.attributes.chapter) - Number(b.attributes.chapter)
        );

        setChapterList(sorted);

        const index = sorted.findIndex(c => c.id === chapterId);
        setCurrentIndex(index);
        setCurrentChapter(sorted[index]);

      } catch (err) {
        console.error("Chapter list error:", err);
      }
    }

    fetchChapters();
  }, [mangaId, chapterId]);

  // ✅ FETCH PAGES
  useEffect(() => {
    async function fetchPages() {
      try {
        const res = await fetch(
          `http://localhost:3000/chapter-panels/${chapterId}`
        );
        const data = await res.json();
        setPages(data.pages);
      } catch (err) {
        console.error("Page load error:", err);
      }
    }

    fetchPages();
  }, [chapterId]);

  // ✅ NEXT CHAPTER
  const nextChapter = () => {
    if (currentIndex < chapterList.length - 1) {
      const nextId = chapterList[currentIndex + 1].id;
      navigate(`/chapter/${nextId}/${mangaId}`);
    }
  };

  // ✅ PREVIOUS CHAPTER
  const prevChapter = () => {
    if (currentIndex > 0) {
      const prevId = chapterList[currentIndex - 1].id;
      navigate(`/chapter/${prevId}/${mangaId}`);
    }
  };

  return (
    <div className="chapter-wrapper">

      {/* ✅ HEADER */}
      <header className="chapter-header">
        <img src={icon} onClick={() => navigate(-1)} />

        <div>
          <h2>Chapter {currentChapter?.attributes?.chapter}</h2>
          <h3>{currentChapter?.attributes?.title || "Untitled"}</h3>
          <p>{currentIndex + 1} / {chapterList.length}</p>
        </div>
      </header>

      {/* ✅ CONTROLS */}
      <div className="chapter-controls">
        <button onClick={prevChapter} disabled={currentIndex === 0}>
          Previous
        </button>

        <button
          onClick={nextChapter}
          disabled={currentIndex === chapterList.length - 1}
        >
          Next
        </button>
      </div>

      {/* ✅ PAGES */}
      <div className="chapter-panels">
        {pages.map((img, i) => (
          <img key={i} src={img} className="chapter-page" />
        ))}
      </div>

    </div>
  );
}

export default Chapters;
