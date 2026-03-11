import "./shows.css";

/** A navbar that allows users to choose between a list of shows */
export default function ShowSelection( { shows, setSelectedShow } ) {
  return (
   <nav className="shows">
      {shows.map((tvShow) => (
        <a key={tvShow.name} className="show"
          onClick={() =>
          setSelectedShow(tvShow)}>{tvShow.name}
        </a>
      ))};
   </nav>
  )
}
