import './search.scss';

export default function Search ({setCity, setSearchQ}) {

  const submit = (formData) => {
    const query = formData.get("query");
    setSearchQ(query)
    setCity('')
  }

  return (
    <>
      <form action={submit} id='form'>
        <label className="form-element" id="location-label">Location:</label>
        <input className="form-element" id="input-query" type="text" name="query" />
        <button className="form-element button-29" id="search-button" role="button" type="submit">Search</button>
      </form>
      <br/>
    </>
  )
}