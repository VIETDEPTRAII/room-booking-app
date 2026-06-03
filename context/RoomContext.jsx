'use client';
import { createContext, useContext } from 'react';
import { ROOMS } from '../mock/rooms';

const RoomContext = createContext(null);

export function RoomProvider({ children }) {
  function getRoomById(id) {
    return ROOMS.find(r => r.id === id) ?? null;
  }

  return (
    <RoomContext.Provider value={{ rooms: ROOMS, getRoomById }}>
      {children}
    </RoomContext.Provider>
  );
}

export function useRooms() {
  return useContext(RoomContext);
}
