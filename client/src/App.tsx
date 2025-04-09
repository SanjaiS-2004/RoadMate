import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import ServiceDetails from "@/pages/ServiceDetails";
import Profile from "@/pages/Profile";
import ServiceHistory from "@/pages/ServiceHistory";
import BookService from "@/pages/BookService";
import ChatbotPage from "@/pages/ChatbotPage";
import SearchPage from "@/pages/SearchPage";
import SplashScreen from "@/components/SplashScreen";
import { useState, useEffect } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/service/:id" component={ServiceDetails} />
      <Route path="/profile" component={Profile} />
      <Route path="/history" component={ServiceHistory} />
      <Route path="/book/:id" component={BookService} />
      <Route path="/chat" component={ChatbotPage} />
      <Route path="/search" component={SearchPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [appLoaded, setAppLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading delay for splash screen
    const timer = setTimeout(() => {
      setShowSplash(false);
      // Add a small delay for the transition to complete before setting app loaded
      setTimeout(() => setAppLoaded(true), 500);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SplashScreen hidden={!showSplash} />
      <div id="app" className={`h-screen flex flex-col ${appLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <Router />
      </div>
    </QueryClientProvider>
  );
}

export default App;
