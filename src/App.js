import React, { useRef, useEffect, useState } from "react";
import { useLocation, Switch } from "react-router-dom";
import AppRoute from "./utils/AppRoute";
import ScrollReveal from "./utils/ScrollReveal";

// Layouts
import LayoutDefault from "./layouts/LayoutDefault";
// Views
import Home from "./views/Home";
import Asking from "./views/Asking";
import Lore from "./views/Lore";
import Redbluepill from "./views/Redbluepill";
import Howto from "./views/Howto";
import DapRuoi from "./views/Game";
import Halloffame from "./views/HallOfFame";
// Elements
import LoadingPage from "./components/elements/Loading";
import Meme from "./views/Meme";
import MusicButton from "./views/Music";
import LayoutDefaultCustom from "./layouts/LayoutDefault-custom";
import ComingSoon from "./views/ComingSoon";

const App = () => {
  const childRef = useRef();
  let location = useLocation();

  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (childRef.current) {
  //     childRef.current.init();
  //   }

  //   // Set trạng thái loading
  //   const timeoutId = setTimeout(() => {
  //     setLoading(false);
  //   }, 2300);

  //   // Cleanup khi component unmount
  //   return () => {
  //     if (timeoutId) {
  //       clearTimeout(timeoutId);
  //     }
  //   };
  // }, [location]);

  return (
    <ScrollReveal
      ref={childRef}
      children={() => (
        <>
          <Switch>
            <AppRoute exact path="/" component={Asking}/>
            <AppRoute path="/home" component={Home} layout={LayoutDefault} />
            <AppRoute path="/npc-lore" component={Lore} layout={LayoutDefault} />
            <AppRoute path="/redbluepill" component={Redbluepill} />
            <AppRoute path="/howto" component={Howto} layout={LayoutDefault}/>
            <AppRoute path="/npc-maker" component={Meme} layout={LayoutDefaultCustom}/>
            <AppRoute path="/games" component={ComingSoon} layout={LayoutDefaultCustom}/>
            <AppRoute path="/halloffame" component={Halloffame} layout={LayoutDefaultCustom}/>
          </Switch>
          <MusicButton />
          {loading && (
            <LoadingPage show={loading} image="./../../assets/images/BG.png" />
          )}
        </>
      )}
    />
  );
};

export default App;
