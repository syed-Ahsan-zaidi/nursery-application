import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/CartSlice";
import "./ProductList.css";

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const plantsArray = [
    {
      category: "Air Purifying",
      plants: [
        {
          name: "Snake Plant",
          image:
            "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
          description: "Hardy and helps clean indoor air.",
          cost: 15,
        },
        {
          name: "Spider Plant",
          image:
            "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
          description: "Easy to care for and great for beginners.",
          cost: 12,
        },
        {
          name: "Peace Lily",
          image:
            "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lily-4269365_1280.jpg",
          description: "Beautiful white blooms and air purifier.",
          cost: 18,
        },
        {
          name: "Boston Fern",
          image:
            "https://cdn.pixabay.com/photo/2020/04/30/19/52/fern-5114414_1280.jpg",
          description: "Adds a touch of elegance to any room.",
          cost: 20,
        },
        {
          name: "Rubber Plant",
          image:
            "https://hortology.co.uk/cdn/shop/files/Ficus-elastica-Robusta-Rubber-Plant-35x160cm-Grigio-New-Egg-Pot-Planter-Antique-White-Concrete-45x38cm_1200x.jpg?v=1761749058",
          description: "Large glossy leaves with low-maintenance care.",
          cost: 25,
        },
        {
          name: "Aloe Vera",
          image:
            "https://www.shutterstock.com/image-photo/aloe-vera-plant-png-natural-600nw-2496905371.jpg",
          description: "Medicinal succulent that refreshes air quality.",
          cost: 10,
        },
      ],
    },
    {
      category: "Aromatic",
      plants: [
        {
          name: "Lavender",
          image:
            "https://t3.ftcdn.net/jpg/18/22/05/44/360_F_1822054471_FzPjZPQvmRTmV9J3pdDG9SABCCmMUJw6.jpg",
          description: "Calming scent used in aromatherapy.",
          cost: 20,
        },
        {
          name: "Rosemary",
          image:
            "https://static.vecteezy.com/system/resources/thumbnails/048/935/739/small_2x/green-aromatic-rosemary-branch-on-isolated-background-for-cooking-and-health-png.png",
          description: "Fragrant herb perfect for cooking and decor.",
          cost: 15,
        },
        {
          name: "Mint",
          image:
            "https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-mint-leaves-isolated-png-image_9201278.png",
          description: "Refreshing scent for teas and living spaces.",
          cost: 12,
        },
        {
          name: "Jasmine",
          image:
            "https://static.vecteezy.com/system/resources/thumbnails/046/437/472/small/watercolor-pristine-white-flowers-illustration-free-png.png",
          description: "Sweet-smelling blooms that brighten any room.",
          cost: 22,
        },
        {
          name: "Lemon Balm",
          image:
            "https://img.freepik.com/premium-photo/lemon-balm-isolated-white-background-clipping-path-melissa-plant-fresh-green-leaf-mint_157837-4336.jpg",
          description: "Citrusy leaves that help soothe and relax.",
          cost: 14,
        },
        {
          name: "Hyacinth",
          image:
            "https://img.freepik.com/free-photo/blue-hyacinth-isolated_2829-13890.jpg",
          description: "Intensely fragrant springtime blooms.",
          cost: 18,
        },
      ],
    },
    {
      category: "Low Maintenance",
      plants: [
        {
          name: "Cast Iron Plant",
          image:
            "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=1364&auto=format&fit=crop",
          description: "Thrives in low light and with little attention.",
          cost: 20,
        },
        {
          name: "ZZ Plant",
          image:
            "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=1364&auto=format&fit=crop",
          description: "Architectural leaves and easy care.",
          cost: 25,
        },
        {
          name: "Pothos",
          image:
            "https://images.unsplash.com/photo-1591958911259-bee2173bdccc?q=80&w=1364&auto=format&fit=crop",
          description: "A trailing vine that is hard to kill.",
          cost: 15,
        },
        {
          name: "Succulent Mix",
          image:
            "https://www.shutterstock.com/image-photo/decorative-mixed-succulent-arrangement-isolated-600w-2731543655.jpg",
          description: "A mix of hardy succulents for busy plant lovers.",
          cost: 12,
        },
        {
          name: "Jade Plant",
          image:
            "https://thumbs.dreamstime.com/b/jade-plant-pot-isolated-white-background-jade-plant-pot-isolated-clear-white-background-286045793.jpg",
          description: "Symbol of good luck and very resilient.",
          cost: 18,
        },
        {
          name: "Philodendron",
          image:
            "https://img.freepik.com/premium-photo/philodendron-xanadu-xanadu-leaves-isolated-white-background-with-clipping-path_256160-182.jpg",
          description: "Heart-shaped leaves that trail beautifully.",
          cost: 16,
        },
      ],
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-container">
      {plantsArray.map((categoryObj, idx) => (
        <div key={idx}>
          <h2 className="category-title">{categoryObj.category}</h2>
          <div className="product-grid">
            {categoryObj.plants.map((plant, i) => (
              <div className="product-card" key={i}>
                <img src={plant.image} alt={plant.name} />
                <h3>{plant.name}</h3>
                <p>{plant.description}</p>
                <p className="price">${plant.cost}</p>
                <button
                  disabled={cartItems.some((item) => item.name === plant.name)}
                  onClick={() => handleAddToCart(plant)}
                  className="add-to-cart-btn"
                >
                  {cartItems.some((item) => item.name === plant.name)
                    ? "Added"
                    : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
