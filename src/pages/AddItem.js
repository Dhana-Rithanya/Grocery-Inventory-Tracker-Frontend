import "../Styles/AddItems.css";
import { useForm } from "react-hook-form";
import { useOutletContext } from "react-router-dom";

function AddItem() {
  const { setData } = useOutletContext();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      note: "None",
    },
  });
  const onSubmithandler = (fdata) => {
    const newItem = {
      ...fdata,
      id: Date.now(),
    };
    setData((prevData) => [...prevData, newItem]);
    alert("Item added successfully");
    reset();
  };

  return (
    <div className="add-box">
      <h1 className="add-title">Add New Item</h1>

      <form onSubmit={handleSubmit(onSubmithandler)}>
        <label>Item Name:</label>
        <input {...register("name")} className="input" required />

        <label>Quantity:</label>
        <input
          {...register("quantity")}
          type="number"
          className="input"
          required
        />

        <label>Category:</label>
        <input {...register("category")} className="input" required />

        <label>Expiry Date:</label>
        <input
          {...register("expiryDate")}
          type="date"
          className="input"
          required
        />

        <label>Price:</label>
        <input
          {...register("price")}
          type="number"
          className="input"
          required
        />

        <label>Note:</label>
        <input {...register("note")} className="input" />

        <button type="submit" className="submit">
          Add Item
        </button>
      </form>
    </div>
  );
}

export default AddItem;
