import React, { useEffect, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const Verify = () => {
  const navigate = useNavigate();
  const { token, setCartItems, backendUrl } = useContext(ShopContext);
  const [searchParams] = useSearchParams();

  const success = searchParams.get("success");
  const userId = searchParams.get("userId");
  const items = searchParams.get("items");
  const amount = searchParams.get("amount");
  const address = searchParams.get("address");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        if (!token) return;

        const response = await axios.post(
          backendUrl + "/api/order/verifyStripe",
          {
            success,
            userId,
            items: items ? JSON.parse(decodeURIComponent(items)) : [],
            amount: amount ? Number(amount) : 0,
            address: address ? JSON.parse(decodeURIComponent(address)) : {},
          },
          { headers: { token } }
        );

        if (response.data.success) {
          setCartItems({});
          navigate("/orders");
        } else {
          navigate("/cart");
        }
      } catch (error) {
        console.log(error);
        toast.error(error.message);
      }
    };

    verifyPayment();
  }, [token, success, userId, items, amount, address, backendUrl, navigate, setCartItems]);

  return <div></div>;
};

export default Verify;
