export const initialState = {
    openSidebar: true,
    destDetailId : null,
    tourDetailId : null,
    fetchingDestination : true,
    destination: [],
    fetchingTours : true,
    tours: [],
}

export const reduserTypes ={
    toogleSidebar : "TOOGLE_SIDEBAR",
    fetchingDestination : "FETCHING_DESTINATION",
    fetchedDestination : "FETCHED_DESTINATION",
    fetchingTours : "FETCHING_TOURS",
    fetchedTours : "FETCHED_TOURS",
    destinationDetail : "DESTINATION_DETAIL",
    tourDetail : "TOUR_DETAIL"
}

export const reduser = (state=initialState, action) => {
    switch(action.type) {
        case(reduserTypes.toogleSidebar):
        return {
            ...state,
            openSidebar: !state.openSidebar
        };
        case(reduserTypes.fetchingDestination):
        return {
            ...state,
            fetchingDestination : true
        };
        case(reduserTypes.fetchingTours):
        return {
            ...state,
            fetchingTours : true
        };
        case(reduserTypes.fetchedDestination):
        return {
            ...state,
            destination: action.payload,
            fetchingDestination : false
        };
        case(reduserTypes.fetchedTours):
        return {
            ...state,
            tours: action.payload,
            fetchingTours : false
        };
        case(reduserTypes.destinationDetail):
        return {
            ...state,
            destDetailId : action.payload
        };
        case(reduserTypes.tourDetail):
        return {
            ...state,
            tourDetailId : action.payload
        }
    }
}