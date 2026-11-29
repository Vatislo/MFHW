// 1

import { useState } from "react"

export function ClickCounter({ name }) {
    const [count, setCount] = useState(0)

    // TODO: допиши useEffect, который пишет «считаем: name»
    // в консоли при каждом изменении name

    return (
      <button onClick={() => setCount(count + 1)}>
        {name}: {count}
      </button>
    )
  }