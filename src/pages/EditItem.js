import { useParams, useOutletContext, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import "../Styles/EditItem.css";

function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, setData } = useOutletContext();

  const { register, handleSubmit, reset } = useForm();

  const selectedItem = data.find(
    (item) => item.id === Number(id)
  );

  useEffect(() => {
    if (selectedItem) {
      reset({
        id: selectedItem.id,
        name: selectedItem.name,
        quantity: selectedItem.quantity,
      });
    }
  }, [selectedItem, reset]);

  const onSubmitHandler = (updatedData) => {
    const updatedList = data.map((item) =>
      item.id === Number(id)
        ? { ...item, ...updatedData }
        : item
    );

    setData(updatedList); 
    alert("Item updated successfully");
    navigate("/inventories"); 
  };

  const deleteHandler = () => {
    const updatedList = data.filter((item) => item.id !== Number(id));
    setData(updatedList);
    alert("Item deleted successfully");
    navigate("/inventories");
  };

  if (!selectedItem) {
    return <h2>Item not found</h2>;
  }

  return (
    <div className="edit-box">
      <h1 className="edit-title">Edit Item</h1>

      <form onSubmit={handleSubmit(onSubmitHandler)}>

        <label>ID:</label>
        <input {...register("id")} className="input" disabled />

        <label>Item Name:</label>
        <input {...register("name", { required: true })} className="input" />

        <label>Quantity:</label>
        <input
          {...register("quantity", { required: true })}
          type="number"
          className="input"
        />

        <button type="submit" className="save">
          Save Changes
        </button>

        <button type="button" className="delete" onClick={deleteHandler}>
          Delete Item
        </button>

      </form>
    </div>
  );
}

export default EditItem;
