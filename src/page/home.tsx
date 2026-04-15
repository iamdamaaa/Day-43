import { IdCardIcon, Star } from "lucide-react";
import { useEffect, useState } from "react";
import RecipesCard from "../components/recipesCard";

const Home = () => {
  const [recipeList, setRecipeList] = useState<any>(null);
  useEffect(() => {
    getData();
  }, []);
  const getData = async () => {
    try {
      fetch("https://dummyjson.com/recipes?limit=12")
        .then((res) => {
          return res.json();
        })
        .then((data) => {
          setRecipeList(data);
          console.log("data", data);
        });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="p-4">
      <section>
        <div className="p-4">
          <h2 className="font-bold text-gray-800">Welcome to the Dashboard</h2>
          <div className="grid grid-cols-6 pt-7 space-x-4 space-y-4">
            {recipeList?.recipes.map((item: any) => {
              return <RecipesCard item={item} key={item.id} />;
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
