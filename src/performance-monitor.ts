interface FrameSample {
  timestamp: number
  duration: number
}

const SAMPLE_WINDOW = 2000
const UPDATE_INTERVAL = 500
const TARGET_FRAME_TIME = 1000 / 60

class PerformanceMonitor {
  private samples: FrameSample[] = []
  private visible = false
  private lastUpdate = 0
  private panel: HTMLDivElement | null = null
  private canvas: HTMLCanvasElement | null = null

  initialize(canvas: HTMLCanvasElement) {
    if (this.panel) return

    this.canvas = canvas

    this.panel = document.createElement('div')
    this.panel.id = 'performance-monitor'
    this.panel.hidden = true

    document.body.append(this.panel)

    window.addEventListener('keydown', event => {
      if (event.code !== 'F3' || event.repeat) return

      event.preventDefault()
      this.toggle()
    })
  }

  toggle() {
    this.visible = !this.visible

    if (this.panel) {
      this.panel.hidden = !this.visible
    }

    this.samples = []
    this.lastUpdate = 0

    if (this.visible) {
      this.update()
    }
  }

  begin(): number {
    return this.visible ? performance.now() : -1
  }

  end(start: number) {
    if (!this.visible || start < 0) return

    const now = performance.now()

    this.samples.push({
      timestamp: now,
      duration: now - start
    })

    while (
      this.samples.length > 0 &&
      now - this.samples[0]!.timestamp > SAMPLE_WINDOW
    ) {
      this.samples.shift()
    }

    if (now - this.lastUpdate >= UPDATE_INTERVAL) {
      this.lastUpdate = now
      this.update()
    }
  }

  private update() {
    if (!this.panel || !this.canvas) return

    if (this.samples.length < 2) {
      this.panel.textContent = 'Collecting rendering samples...'
      return
    }

    const durations = this.samples.map(
      sample => sample.duration
    )

    const sorted = [...durations].sort((a, b) => a - b)

    const average =
      durations.reduce((sum, duration) => sum + duration, 0)
      / durations.length

    const maximum = sorted[sorted.length - 1] ?? 0

    const p95 = sorted[
      Math.min(
        sorted.length - 1,
        Math.ceil(sorted.length * 0.95) - 1
      )
    ] ?? 0

    const first = this.samples[0]!
    const last = this.samples[this.samples.length - 1]!

    const elapsed = last.timestamp - first.timestamp

    const fps = elapsed > 0
      ? (this.samples.length - 1) * 1000 / elapsed
      : 0

    const slowFrames = durations.filter(
      duration => duration > TARGET_FRAME_TIME
    ).length

    const workload = average * fps / 10

    const rating =
      average <= 10 ? 'Excellent' :
      average <= TARGET_FRAME_TIME ? 'Good' :
      average <= 33.3 ? 'Needs improvement' :
      'Heavy rendering workload'

    this.panel.textContent = [
      'PLANET PERFORMANCE',
      '',
      `Render FPS     ${fps.toFixed(1)}`,
      `Average CPU    ${average.toFixed(2)} ms`,
      `P95 CPU        ${p95.toFixed(2)} ms`,
      `Maximum CPU    ${maximum.toFixed(2)} ms`,
      `Slow renders   ${slowFrames}/${durations.length}`,
      `CPU draw load  ${workload.toFixed(1)}%`,
      '',
      `Resolution     ${this.canvas.width} x ${this.canvas.height}`,
      `Assessment     ${rating}`,
      '',
      'F3 to hide'
    ].join('\n')
  }
}

export const performanceMonitor = new PerformanceMonitor()
