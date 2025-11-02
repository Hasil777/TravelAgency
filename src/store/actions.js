import { reduserTypes } from "./reduser"

export const toggleSidebar = () => {
    return {
        type: reduserTypes.toogleSidebar
    }
}

export const fetchingDestination = () => {
    return {
        type: reduserTypes.fetchingDestination
    }
}

export const fetchingTours = () => {
    return {
        type: reduserTypes.fetchingTours
    }
}

export const fetchedDestination = (destination) => {
    return {
        type: reduserTypes.fetchedDestination,
        payload: destination
    }
}

export const fetchedTours = (tours) => {
    return {
        type: reduserTypes.fetchedTours,
        payload: tours
    }
}

export const destDetailId = (id) => {
    return {
        type : reduserTypes.destinationDetail,
        payload: id
    }
}

export const tourDetailId = (id) => {
    return {
        type : reduserTypes.tourDetail,
        payload: id
    }
}
