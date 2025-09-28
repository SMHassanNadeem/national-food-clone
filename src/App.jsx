import './App.css'
import Layout from './Layout';
import Home from './Home';
import Form from './react-hook-form'
import PageNotFound from './pageNotFound'
import Page1 from './page1';
import { useRoutes } from 'react-router-dom';
export default function App() {
  function CustomRoute(){
    const element = useRoutes([
      {
        path:'/',
        element:<Layout/>,
        children:[
          { path:'/home',element:<Home />},
          {index:true,element:<Home/>},
          { path:'/Form',element:<Form />},
          {path:'/our-story',element:<Page1 />},
          {path:'*',element:<PageNotFound/>}
        ]
      }
    ]);
    return element;
  }
  return (
    <>
      <CustomRoute/>
    </>
  )
}