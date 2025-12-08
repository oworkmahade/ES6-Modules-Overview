const Watch = ({ watch }) => {
  const { name, price, brand, features, image } = watch;
  console.log(image);

  return (
    <div>
      <h3>
        Name: {name} , Price: {price}, Brand: {brand},Features: {features}{" "}
        <img style={{ width: "50px" }} src={image}></img>
      </h3>
    </div>
  );
};

export { Watch };
