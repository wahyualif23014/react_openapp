// src/pages/PageHome.jsx
import React from 'react';

function PageHome() {
  return React.createElement(
    'main',
    { className: 'page-content' },

    React.createElement('h2', 
      { style: { fontSize: '2.2rem', fontWeight: 'bold', color: '#1a222d', marginBottom: '0.5rem' } }, 
      'Dashboard Data Kabupaten Gresik'
    ),
    React.createElement('p', 
      { style: { fontSize: '1rem', color: '#555', marginTop: '0', marginBottom: '2rem', fontStyle: 'italic' } }, 
      'Sistem Informasi Terpadu Data Kabupaten Gresik'
    ),

    // --- Hero Section ---
    React.createElement(
      'div',
      { 
        className: 'chart-card',
        style: { 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '3rem 2rem',
          textAlign: 'center',
          marginBottom: '2rem',
          borderRadius: '10px'
        }
      },
      React.createElement('h1', 
        { style: { fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', margin: '0 0 1rem 0' } }, 
        'Selamat Datang'
      ),
      React.createElement('p', 
        { style: { fontSize: '1.2rem', marginBottom: '2rem', opacity: 0.95 } }, 
        'Portal Data dan Statistik Kabupaten Gresik'
      ),
      React.createElement('p', 
        { style: { fontSize: '1rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto' } }, 
        'Akses data kependudukan, ekonomi, dan informasi penting lainnya dalam satu platform terintegrasi'
      )
    ),

    // --- Menu Cards Grid ---
    React.createElement(
      'div',
      { className: 'chart-grid', style: { gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' } },

      // Card 1: Data Kependudukan
      React.createElement(
        'div',
        { 
          className: 'chart-card',
          style: { 
            borderTop: '5px solid #36A2EB',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s',
            ':hover': { transform: 'translateY(-5px)' }
          }
        },
        React.createElement(
          'div',
          { style: { textAlign: 'center', padding: '1rem 0' } },
          React.createElement('div', 
            { 
              style: { 
                fontSize: '3rem',
                marginBottom: '1rem',
                color: '#36A2EB'
              } 
            }, 
            '👥'
          ),
          React.createElement('h3', 
            { style: { color: '#2c3e50', fontSize: '1.4rem', marginBottom: '0.5rem' } }, 
            'Data Kependudukan'
          ),
          React.createElement('p', 
            { style: { color: '#7f8c8d', fontSize: '0.95rem', lineHeight: '1.6' } }, 
            'Informasi jumlah penduduk, distribusi usia, jenis kelamin, dan tingkat pendidikan'
          ),
          React.createElement(
            'a',
            {
              href: '/penduduk',
              style: {
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.5rem 1.5rem',
                background: '#36A2EB',
                color: 'white',
                borderRadius: '5px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '500'
              }
            },
            'Lihat Data →'
          )
        )
      ),

      // Card 2: Data Ekonomi
      React.createElement(
        'div',
        { 
          className: 'chart-card',
          style: { 
            borderTop: '5px solid #4BC0C0',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }
        },
        React.createElement(
          'div',
          { style: { textAlign: 'center', padding: '1rem 0' } },
          React.createElement('div', 
            { 
              style: { 
                fontSize: '3rem',
                marginBottom: '1rem',
                color: '#4BC0C0'
              } 
            }, 
            '💼'
          ),
          React.createElement('h3', 
            { style: { color: '#2c3e50', fontSize: '1.4rem', marginBottom: '0.5rem' } }, 
            'Data Ekonomi'
          ),
          React.createElement('p', 
            { style: { color: '#7f8c8d', fontSize: '0.95rem', lineHeight: '1.6' } }, 
            'Statistik PDRB, sektor ekonomi, tenaga kerja, dan tingkat kemiskinan'
          ),
          React.createElement(
            'a',
            {
              href: '/ekonomi',
              style: {
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.5rem 1.5rem',
                background: '#4BC0C0',
                color: 'white',
                borderRadius: '5px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '500'
              }
            },
            'Lihat Data →'
          )
        )
      ),

      // Card 3: Tentang
      React.createElement(
        'div',
        { 
          className: 'chart-card',
          style: { 
            borderTop: '5px solid #FF9F40',
            cursor: 'pointer',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }
        },
        React.createElement(
          'div',
          { style: { textAlign: 'center', padding: '1rem 0' } },
          React.createElement('div', 
            { 
              style: { 
                fontSize: '3rem',
                marginBottom: '1rem',
                color: '#FF9F40'
              } 
            }, 
            'ℹ️'
          ),
          React.createElement('h3', 
            { style: { color: '#2c3e50', fontSize: '1.4rem', marginBottom: '0.5rem' } }, 
            'Tentang Aplikasi'
          ),
          React.createElement('p', 
            { style: { color: '#7f8c8d', fontSize: '0.95rem', lineHeight: '1.6' } }, 
            'Informasi mengenai sistem, sumber data, dan panduan penggunaan aplikasi'
          ),
          React.createElement(
            'a',
            {
              href: '/tentang',
              style: {
                display: 'inline-block',
                marginTop: '1rem',
                padding: '0.5rem 1.5rem',
                background: '#FF9F40',
                color: 'white',
                borderRadius: '5px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '500'
              }
            },
            'Selengkapnya →'
          )
        )
      )
    ),

    // --- Info Section ---
    React.createElement(
      'div',
      { 
        className: 'chart-card',
        style: { 
          marginTop: '2rem',
          background: '#f8f9fa',
          borderLeft: '4px solid #667eea'
        }
      },
      React.createElement('h3', 
        { style: { color: '#2c3e50', fontSize: '1.3rem', marginBottom: '1rem' } }, 
        '📊 Tentang Dashboard'
      ),
      React.createElement('p', 
        { style: { color: '#555', lineHeight: '1.8', marginBottom: '0.5rem' } }, 
        'Dashboard ini menyediakan visualisasi data komprehensif mengenai Kabupaten Gresik. Data yang ditampilkan meliputi aspek kependudukan dan ekonomi yang diperbarui secara berkala.'
      ),
      React.createElement('p', 
        { style: { color: '#555', lineHeight: '1.8', margin: '0' } }, 
        'Gunakan menu navigasi di atas untuk mengakses berbagai kategori data yang tersedia.'
      )
    )
  );
}

export default PageHome;