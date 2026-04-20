import React, { useState, useEffect } from "react";
import Map , {Marker, Popup} from "react-map-gl/maplibre";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {  listLogEntries } from './API'
import PlaceEntryForm from "./PlaceEntryForm";
import './index.css'

const App = () => {
  const [logEntries, setLogEntries] = useState([])
  const [showPopup, setShowPopup ] = useState({})
  const [addEntryLocation, setAddEntryLocation] = useState(null)
  const [viewState, setViewState] = useState({
    longitude: -122.4376,
    latitude: 37.7577,
    zoom: 2,
  });

  const getEntries = async() => {
      const logEntriesAPI = await listLogEntries();
      setLogEntries(logEntriesAPI)
  }

  useEffect(() => {
   getEntries()
  }, [])

  const showAddMarkerPopup = (e) => {
    console.log(e)
    const longitude = e.lngLat.lng;
    const latitude = e.lngLat.lat;
    setAddEntryLocation({
      latitude,
      longitude
    })
  }

  return (
    <div style={{ width: "100vw", height: "100vh" }} >
      <Map
        {...viewState}
        onMove={(e) => setViewState(e.viewState)}
        mapLib={maplibregl}
        onClick={(e) => {
          showAddMarkerPopup(e);
          setShowPopup({})
        }}
        mapStyle="https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json"
      >
          {
            logEntries.map(entry => (
              <>
                <Marker 
                    key={entry._id} 
                    longitude={entry.longitude} 
                    latitude={entry.latitude} 
                    anchor="bottom" 
                    onClick={(e)=>{ 
                      setShowPopup(entry)
                      /*This stops a new pin from dropping when you just wanted to see a popup */
                      e.originalEvent.stopPropagation();
                    }}
                > <div  style={{ color: 'red', fontSize: '30px' }}>📍</div>
                </Marker>
                {showPopup._id === entry._id && (
                  <Popup 
                    longitude={entry.longitude}
                    latitude={entry.latitude}
                    anchor="top"
                    closeButton={true}
                    closeOnClick={false}
                    dynamicPosition={true}
                    onClose={() => setShowPopup({})
                  }> 
                      <div className="entry-popup">
                        {entry.image && (
                          <div className="popup-image-container">
                            <img src={entry.image} alt={entry.title} />
                          </div>
                        )}
                        <div className="popup-content">
                          <h3>{entry.title}</h3>
                          <div className="rating-display">
                              {Array.from({ length: 5 }, (_, i) => (
                              <span key={i} style={{ color: i < Number(entry.rating) ? '#ffc107' : '#e4e5e9' }}>
                                ★
                              </span>
                            ))}
                          </div>
                          <p className="popup-comments">{entry.comments}</p>
                          <p className="popup-description">{entry.description}</p>
                          <div className="popup-footer">
                            <small>Visited: {new Date(entry.visitDate).toLocaleDateString()}</small>
                          </div>
                        </div>
                      </div>
                  </Popup>
                )}
              </>
            ))
          }
          {
            addEntryLocation ? (
            <>
              <Marker 
                longitude={addEntryLocation.longitude} 
                latitude={addEntryLocation.latitude}
              >
                  <div style={{fontSize: '30px', filter: 'hue-rotate(180deg)'}}>📍</div>
              </Marker>
              <Popup 
                    longitude={addEntryLocation.longitude}
                    latitude={addEntryLocation.latitude}
                    anchor="top"
                    closeButton={true}
                    closeOnClick={false}
                    onClose={() => setAddEntryLocation(null)
                  }> 
                        <PlaceEntryForm onClose={()=>{setAddEntryLocation(null); 
                          getEntries();}} location={addEntryLocation}/>
                      
              </Popup>
            </>
          ) : null
          }
      </Map>
    </div>
  );
};

export default App;

