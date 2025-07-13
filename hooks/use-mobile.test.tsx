import { renderHook, act } from '@testing-library/react'
import { useIsMobile } from './use-mobile'

describe('useIsMobile', () => {
  const setScreenWidth = (width: number) => {
    // @ts-ignore
    global.innerWidth = width
    act(() => {
      global.dispatchEvent(new Event('resize'))
    })
  }

  it('retorna true para telas menores que 768px', () => {
    setScreenWidth(500)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)
  })

  it('retorna false para telas maiores ou iguais a 768px', () => {
    setScreenWidth(1024)
    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(false)
  })
}) 