import React, { createContext, useCallback, useEffect, useState } from "react";
import {
  allEditorialRecipes,
  draftRecipes,
  publishedRecipes,
} from "../data/recipes";

const USER_RECIPES_KEY = "foodie_user_recipes";
const BOOKMARKS_KEY = "foodie_bookmarks";

function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// eslint-disable-next-line react-refresh/only-export-components
export const recipecontext = createContext(null);

const Recipescontext = ({ children }) => {
  // Public published recipes NEVER depend on localStorage.
  const [userRecipes, setUserRecipes] = useState(() =>
    safeReadStorage(USER_RECIPES_KEY, [])
  );
  const [bookmarks, setBookmarks] = useState(() =>
    safeReadStorage(BOOKMARKS_KEY, [])
  );

  useEffect(() => {
    try {
      localStorage.setItem(USER_RECIPES_KEY, JSON.stringify(userRecipes));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [userRecipes]);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [bookmarks]);

  const addUserRecipe = useCallback((recipe) => {
    setUserRecipes((prev) => [
      {
        ...recipe,
        source: "user",
        editorialStatus: "draft", // Unreviewed user submissions remain drafts
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  }, []);

  const updateUserRecipe = useCallback((id, updates) => {
    setUserRecipes((prev) =>
      prev.map((item) =>
        String(item.id) === String(id)
          ? { ...item, ...updates, updatedAt: new Date().toISOString() }
          : item
      )
    );
  }, []);

  const deleteUserRecipe = useCallback((id) => {
    setUserRecipes((prev) =>
      prev.filter((item) => String(item.id) !== String(id))
    );
  }, []);

  const toggleBookmark = useCallback((slug) => {
    setBookmarks((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const isBookmarked = useCallback(
    (slug) => bookmarks.includes(slug),
    [bookmarks]
  );

  return (
    <recipecontext.Provider
      value={{
        // Permanent public editorial data
        publishedRecipes,
        draftRecipes,
        allEditorialRecipes,
        // Backward-compatible alias for components expecting `data`
        data: publishedRecipes,
        // Separate private user-created recipes (stored in localStorage)
        userRecipes,
        addUserRecipe,
        updateUserRecipe,
        deleteUserRecipe,
        // Bookmarks
        bookmarks,
        toggleBookmark,
        isBookmarked,
      }}
    >
      {children}
    </recipecontext.Provider>
  );
};

export default Recipescontext;
