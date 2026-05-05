import {useState,useEffect} from "react"
import NewsCard from "./NewsCard"
export default function News()
{
    const [news,setNews]=useState([]);
    const [search,setSearch]=useState("tesla");
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(false);
    const [CurrentPage,SetcurrentPage]=useState(1);

    const itemsperpage=6;
    
    useEffect(()=>{
        fetchdata();
    },[]);

    const lastind=itemsperpage*CurrentPage;
    const firstind=lastind-itemsperpage;
    const currentNews=news.slice(firstind,lastind);
    const totalpage=Math.ceil(news.length/itemsperpage);

    function changePage(pageno){
        if(pageno>0 && pageno<=totalpage){
        SetcurrentPage(pageno);
        }
    }
    function fetchdata(){
        setLoading(true);

        fetch('https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=6ce64e9196ea4e61bbc5fa870e6db043')
        .then(res=>res.json())
        .then(data=>{
            // if(data.status!=="ok"){
            //     throw new Error("API Error");
            // }
            setNews(data.articles || []);
            setLoading(false);
        })
        .catch(()=>
        {
            setError("Data Not Available");
            setLoading(false)
        }
        );
    }

    if(loading){
        return<h1>Loading...</h1>;
    }
    if(error)return<h1>{error}</h1>;
    if(currentNews.length==0) return <h2>No news Found</h2>;
    return(
        <>
            <h1>NEWS</h1>
            {
                currentNews.map((article,index)=>(
                    <div key={index}>
                        <h2>{article.title}</h2>
                        <img src={article.urlToImage} alt="" height={150} width={150}/>
                        <p>{article.description}</p>
                    </div>
                ))
            }

            {/* <h3>Latest News</h3>
            <input type="text"
             placeholder="Search News..."
             value={search}
             onChange={(e) => setSearch(e.target.value)} />
            
            
            <button onClick={fetchdata}>Search</button>
                    {news.map((item,index)=>(
                        <NewsCard key={index} news={item}/>
                    ))} */}
            <br />
            {/* <button onClick={()=>changePage(CurrentPage-1)}>Previous Page</button> */}
            <div className="page">
            {[...Array(totalpage)].map((_, i) => (
                <button
                    key={i}
                    onClick={() => SetcurrentPage(i + 1)}
                    style={{
                    margin: "5px",
                    fontWeight: CurrentPage === i + 1 ? "bold" : "normal",
                    backgroundColor:"blue",
                    }}>
                    {i + 1}
                </button>
            ))}
            </div>
            <br />
            {/* <button onClick={()=>changePage(CurrentPage+1)} disabled={CurrentPage===totalpage}>Next Page</button> */}
        </>
    )
}