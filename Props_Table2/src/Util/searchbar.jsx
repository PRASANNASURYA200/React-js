const Searchbar = ({ value }) => {
  return (
    <div>
      <input
        type="search"
        placeholder={`Search ${value.toLowerCase()}`}
      />
    </div>
  );
};

export default Searchbar;
