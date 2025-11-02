import {PiMapPinLineBold} from "react-icons/pi"
import {BsSendPlus} from "react-icons/bs"
import { GiAirplaneDeparture } from "react-icons/gi"
import { TbMapPinPlus } from "react-icons/tb"
import { PiUsersDuotone } from "react-icons/pi"
import { fetchedDestination, fetchedTours, fetchingDestination, fetchingTours } from "../store/actions"

export const SidebarMenusButton  = [
    {id: "1", path: "/isAdmin", icon: PiMapPinLineBold, label: "Destination"},
    {id: "2", path: "/isAdmin/create-destination", icon: TbMapPinPlus, label: "Create Destination"},
    {id: "3", path: "/isAdmin/tours", icon: GiAirplaneDeparture, label: "Tours"},
    {id: "4", path: "/isAdmin/create-tours", icon: BsSendPlus, label: "Create tours"},
    {id: "5", path: "/isAdmin/users", icon: PiUsersDuotone, label: "Users"}
    ,

]

export const fetchDestinationData = async (dispatch, apiUrlDes) => {
    try {
      dispatch(fetchingDestination())
      const response = await fetch(apiUrlDes);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const result = await response.json();
      dispatch(fetchedDestination(result));
    } catch (error) {
      console.error("Xatolik: " + error.message);
    }
  }

export const fetchToursData = async (dispatch, apiUrlTours) => {
    try {
      dispatch(fetchingTours())
      const response = await fetch(apiUrlTours);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const result = await response.json();
      dispatch(fetchedTours(result));
    } catch (error) {
      console.error("Xatolik: " + error.message);
    }
  }