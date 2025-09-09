import React from 'react';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';

function Sidebar({ open, onToggle, history }) {
  return (
    <div
      style={{
        width: open ? 200 : 60,
        height: '100vh',
        background: '#222',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 20,
        boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
        transition: 'width 0.2s',
        position: 'relative',
        zIndex: 2
      }}
    >

      {/* Toggle button at the top */}
      <div
        style={{ position: 'absolute', top: 20, left: open ? 170 : 20, cursor: 'pointer', background: '#111', borderRadius: '50%', padding: 4, transition: 'left 0.2s', zIndex: 3 }}
        onClick={onToggle}
        title={open ? 'Close Sidebar' : 'Open Sidebar'}
      >
        {open ? <FaAngleLeft color="#00ff7f" size={20} /> : <FaAngleRight color="#00ff7f" size={20} />}
      </div>

      {/* Chat history */}
      {open && (
        <div style={{ flex: 1, width: '90%', overflowY: 'auto', background: '#181818', borderRadius: 8, padding: 8, marginTop: 56, marginBottom: 16 }}>
          <div style={{ color: '#fff', fontWeight: 600, marginBottom: 8, fontSize: 15 }}>History</div>
          {history && history.length > 0 ? (
            history.map((msg, idx) => (
              <div key={idx} style={{ color: msg.sender === 'user' ? '#00ff7f' : '#fff', fontSize: 13, marginBottom: 6, textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {msg.text}
              </div>
            ))
          ) : (
            <div style={{ color: '#888', fontSize: 13 }}>No history</div>
          )}
        </div>
      )}
    </div>
  );
}

export default Sidebar;