import { useState } from 'react';

export default function Home() {
  const [scale, setScale] = useState(10);

  const hallLength = 24;
  const hallWidth = 12;
  const roomLength = 12;
  const roomWidth = 11;
  const height = 11.6;
  const stairWidth = 4;
  const stairLength = 6;

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#1a1a1a',
      color: '#fff',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{
          textAlign: 'center',
          marginBottom: '10px',
          fontSize: '32px',
          fontWeight: 'bold'
        }}>
          Ground Floor Building Design
        </h1>

        <div style={{
          textAlign: 'center',
          marginBottom: '30px',
          color: '#aaa',
          fontSize: '14px'
        }}>
          <p>Hall: {hallLength}' × {hallWidth}' | Rooms: {roomLength}' × {roomWidth}' each | Height: {height}'</p>
        </div>

        <div style={{
          marginBottom: '20px',
          textAlign: 'center',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px'
        }}>
          <label style={{ fontSize: '16px' }}>Scale:</label>
          <input
            type="range"
            min="5"
            max="15"
            value={scale}
            onChange={(e) => setScale(Number(e.target.value))}
            style={{ width: '200px' }}
          />
          <span style={{ fontSize: '14px', color: '#aaa' }}>{scale}px/ft</span>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '40px'
        }}>
          <svg
            width={hallLength * scale + 2 * roomWidth * scale + 40}
            height={hallLength * scale + 40}
            style={{
              backgroundColor: '#fff',
              border: '2px solid #333',
              borderRadius: '8px'
            }}
          >
            {/* Left Room 1 */}
            <rect
              x={20}
              y={20}
              width={roomWidth * scale}
              height={roomLength * scale}
              fill="#e8f4f8"
              stroke="#2c5282"
              strokeWidth="3"
            />
            <text
              x={20 + (roomWidth * scale) / 2}
              y={20 + (roomLength * scale) / 2 - 10}
              textAnchor="middle"
              fill="#2c5282"
              fontSize="16"
              fontWeight="bold"
            >
              Room 1
            </text>
            <text
              x={20 + (roomWidth * scale) / 2}
              y={20 + (roomLength * scale) / 2 + 10}
              textAnchor="middle"
              fill="#555"
              fontSize="14"
            >
              {roomLength}' × {roomWidth}'
            </text>

            {/* Hall */}
            <rect
              x={20 + roomWidth * scale}
              y={20}
              width={hallWidth * scale}
              height={hallLength * scale}
              fill="#fff9e6"
              stroke="#d97706"
              strokeWidth="3"
            />
            <text
              x={20 + roomWidth * scale + (hallWidth * scale) / 2}
              y={20 + (hallLength * scale) / 2 - 10}
              textAnchor="middle"
              fill="#d97706"
              fontSize="18"
              fontWeight="bold"
            >
              HALL
            </text>
            <text
              x={20 + roomWidth * scale + (hallWidth * scale) / 2}
              y={20 + (hallLength * scale) / 2 + 10}
              textAnchor="middle"
              fill="#555"
              fontSize="14"
            >
              {hallLength}' × {hallWidth}'
            </text>

            {/* Staircase in corner */}
            <rect
              x={20 + roomWidth * scale + 5}
              y={20 + 5}
              width={stairWidth * scale}
              height={stairLength * scale}
              fill="#c7d2fe"
              stroke="#4338ca"
              strokeWidth="2"
            />
            {/* Stair steps */}
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1={20 + roomWidth * scale + 5}
                y1={20 + 5 + (i * stairLength * scale) / 8}
                x2={20 + roomWidth * scale + 5 + stairWidth * scale}
                y2={20 + 5 + (i * stairLength * scale) / 8}
                stroke="#4338ca"
                strokeWidth="1"
              />
            ))}
            <text
              x={20 + roomWidth * scale + 5 + (stairWidth * scale) / 2}
              y={20 + 5 + (stairLength * scale) / 2 + 4}
              textAnchor="middle"
              fill="#4338ca"
              fontSize="10"
              fontWeight="bold"
            >
              STAIR
            </text>

            {/* Right Room 1 */}
            <rect
              x={20 + roomWidth * scale + hallWidth * scale}
              y={20}
              width={roomWidth * scale}
              height={roomLength * scale}
              fill="#f0fdf4"
              stroke="#166534"
              strokeWidth="3"
            />
            <text
              x={20 + roomWidth * scale + hallWidth * scale + (roomWidth * scale) / 2}
              y={20 + (roomLength * scale) / 2 - 10}
              textAnchor="middle"
              fill="#166534"
              fontSize="16"
              fontWeight="bold"
            >
              Room 2
            </text>
            <text
              x={20 + roomWidth * scale + hallWidth * scale + (roomWidth * scale) / 2}
              y={20 + (roomLength * scale) / 2 + 10}
              textAnchor="middle"
              fill="#555"
              fontSize="14"
            >
              {roomLength}' × {roomWidth}'
            </text>

            {/* Left Room 2 */}
            <rect
              x={20}
              y={20 + roomLength * scale}
              width={roomWidth * scale}
              height={roomLength * scale}
              fill="#fef3c7"
              stroke="#92400e"
              strokeWidth="3"
            />
            <text
              x={20 + (roomWidth * scale) / 2}
              y={20 + roomLength * scale + (roomLength * scale) / 2 - 10}
              textAnchor="middle"
              fill="#92400e"
              fontSize="16"
              fontWeight="bold"
            >
              Room 3
            </text>
            <text
              x={20 + (roomWidth * scale) / 2}
              y={20 + roomLength * scale + (roomLength * scale) / 2 + 10}
              textAnchor="middle"
              fill="#555"
              fontSize="14"
            >
              {roomLength}' × {roomWidth}'
            </text>

            {/* Right Room 2 */}
            <rect
              x={20 + roomWidth * scale + hallWidth * scale}
              y={20 + roomLength * scale}
              width={roomWidth * scale}
              height={roomLength * scale}
              fill="#fce7f3"
              stroke="#9f1239"
              strokeWidth="3"
            />
            <text
              x={20 + roomWidth * scale + hallWidth * scale + (roomWidth * scale) / 2}
              y={20 + roomLength * scale + (roomLength * scale) / 2 - 10}
              textAnchor="middle"
              fill="#9f1239"
              fontSize="16"
              fontWeight="bold"
            >
              Room 4
            </text>
            <text
              x={20 + roomWidth * scale + hallWidth * scale + (roomWidth * scale) / 2}
              y={20 + roomLength * scale + (roomLength * scale) / 2 + 10}
              textAnchor="middle"
              fill="#555"
              fontSize="14"
            >
              {roomLength}' × {roomWidth}'
            </text>

            {/* Doors */}
            {/* Left rooms to hall doors */}
            <line
              x1={20 + roomWidth * scale}
              y1={20 + roomLength * scale / 2 - 15}
              x2={20 + roomWidth * scale}
              y2={20 + roomLength * scale / 2 + 15}
              stroke="#000"
              strokeWidth="4"
            />
            <line
              x1={20 + roomWidth * scale}
              y1={20 + roomLength * scale + roomLength * scale / 2 - 15}
              x2={20 + roomWidth * scale}
              y2={20 + roomLength * scale + roomLength * scale / 2 + 15}
              stroke="#000"
              strokeWidth="4"
            />
            {/* Right rooms to hall doors */}
            <line
              x1={20 + roomWidth * scale + hallWidth * scale}
              y1={20 + roomLength * scale / 2 - 15}
              x2={20 + roomWidth * scale + hallWidth * scale}
              y2={20 + roomLength * scale / 2 + 15}
              stroke="#000"
              strokeWidth="4"
            />
            <line
              x1={20 + roomWidth * scale + hallWidth * scale}
              y1={20 + roomLength * scale + roomLength * scale / 2 - 15}
              x2={20 + roomWidth * scale + hallWidth * scale}
              y2={20 + roomLength * scale + roomLength * scale / 2 + 15}
              stroke="#000"
              strokeWidth="4"
            />

            {/* Main entrance */}
            <rect
              x={20 + roomWidth * scale + (hallWidth * scale) / 2 - 20}
              y={18}
              width={40}
              height={4}
              fill="#dc2626"
            />
            <text
              x={20 + roomWidth * scale + (hallWidth * scale) / 2}
              y={12}
              textAnchor="middle"
              fill="#dc2626"
              fontSize="10"
              fontWeight="bold"
            >
              ENTRANCE
            </text>
          </svg>
        </div>

        <div style={{
          backgroundColor: '#2a2a2a',
          padding: '30px',
          borderRadius: '12px',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: '24px',
            marginBottom: '20px',
            borderBottom: '2px solid #444',
            paddingBottom: '10px'
          }}>
            Specifications
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <h3 style={{ fontSize: '18px', color: '#d97706', marginBottom: '10px' }}>Hall</h3>
              <ul style={{ lineHeight: '1.8', color: '#ccc' }}>
                <li>Length: {hallLength} feet</li>
                <li>Width: {hallWidth} feet</li>
                <li>Area: {hallLength * hallWidth} sq ft</li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', color: '#2c5282', marginBottom: '10px' }}>Rooms (4 total)</h3>
              <ul style={{ lineHeight: '1.8', color: '#ccc' }}>
                <li>Dimensions: {roomLength}' × {roomWidth}'</li>
                <li>Area: {roomLength * roomWidth} sq ft each</li>
                <li>2 rooms on left side</li>
                <li>2 rooms on right side</li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', color: '#4338ca', marginBottom: '10px' }}>Staircase</h3>
              <ul style={{ lineHeight: '1.8', color: '#ccc' }}>
                <li>Location: Hall corner</li>
                <li>Connects to upper floor</li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '18px', color: '#16a34a', marginBottom: '10px' }}>Building</h3>
              <ul style={{ lineHeight: '1.8', color: '#ccc' }}>
                <li>Height: {height} feet</li>
                <li>Total Ground Area: {(hallLength * hallWidth) + (4 * roomLength * roomWidth)} sq ft</li>
              </ul>
            </div>
          </div>
        </div>

        <div style={{
          marginTop: '30px',
          textAlign: 'center',
          color: '#888',
          fontSize: '14px'
        }}>
          <p>* All measurements are in feet</p>
          <p>* Use the scale slider to zoom in/out</p>
        </div>
      </div>
    </div>
  );
}
