import { useEffect, useContext, useState } from "react";
import { HeroContext } from "../context/HeroContext";
import CardHero from "../components/CardHero";

const Dashboard = () => {
  const { state, dispatch } = useContext(HeroContext);
  const [search, setSearch] = useState("");

  const getHeroes = async () => {
    if (search.length < 3) return;

    const apiKey = import.meta.env.VITE_SUPERHERO_API_KEY;

    const response = await fetch(
      `https://www.superheroapi.com/api.php/${apiKey}/search/${search}`,
    );

    if (response.ok) {
      const data = await response.json();
      dispatch({ type: "SET_HEROES", payload: data.results });
    }
  };

  useEffect(() => {
    getHeroes();
  }, [search]);

  return (
    <div>
      <h1>Dashboard</h1>
      <form>
        <label for="name">Search:</label>
        <br />
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Ingresa un superheroe"
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>
      <div>
        {state && state.length > 0 ? (
          state.map((hero) => (
            <CardHero key={hero.id} hero={hero} src={hero.image.url}></CardHero>
          ))
        ) : (
          <p>Mmm?...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
