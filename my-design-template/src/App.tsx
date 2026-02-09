// src/App.tsx

// 만약 App.css 파일이 없다면 이 줄은 지워주세요
import './App.css'

function App() {
  return (
    <div className="app-container" style={{ padding: '40px', textAlign: 'center' }}>
      <h1 style={{ color: 'var(--color-primary)' }}>
        🎨 디자인 시스템 템플릿
      </h1>
      
      <p style={{ marginBottom: '20px', color: 'var(--color-text-body, #666)' }}>
        피그마 토큰과 CSS 변수가 적용된 기본 템플릿입니다.
      </p>

      {/* 버튼 색상이 피그마의 Primary 색으로 나오는지 확인용 */}
      <button style={{ 
        backgroundColor: 'var(--color-primary)', 
        color: '#fff', 
        padding: '10px 20px', 
        border: 'none', 
        borderRadius: 'var(--radius-m, 8px)',
        cursor: 'pointer'
      }}>
        Primary 버튼 테스트
      </button>
    </div>
  )
}

export default App