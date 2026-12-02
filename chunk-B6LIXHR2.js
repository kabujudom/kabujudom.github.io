import"./chunk-NWJ5J3BN.js";var a=`<header>
  <p class="case-study__intro">
    I benchmarked statistical baselines, classical machine learning detectors, and deep sequence
    models on 175 freeway incidents. I tested how feature selection and model scope affected
    which incidents the system caught, how quickly it flagged them, and how often it raised a false alarm.
  </p>
  <ul class="case-study__links">
    <li><a href="https://kabu-thesis.streamlit.app/">Dashboard</a></li>
    <li><a href="https://doi.org/10.1007/978-3-032-42044-2_12">Springer Chapter</a></li>
    <li><a href="https://github.com/kabujudom/traffic-anomaly-detection-system">Source Code</a></li>
  </ul>
</header>

<section>
  <h2>Model and feature benchmarking</h2>
  <p>
    I evaluated five detection methods using speed, occupancy, and both signals together.
    The incident streams came from Caltrans PeMS at five-minute intervals. Across five folds,
    I tuned model settings and alert thresholds on 140 streams and evaluated them on 35 held-out
    streams per fold. The results track incident detection rate, false alarm rate, and mean time
    to detection.
  </p>
  <p>
    This feature and model comparison was published in Springer\u2019s
    <cite>Communications in Computer and Information Science</cite>, vol. 3158,
    with Dr. Mohammad Bawaneh and Dr. Vilmos Simon.
  </p>
</section>

<section>
  <h2>One shared model across stations</h2>
  <p>
    In a separate experiment, I compared models trained individually for each stream with models
    trained on pooled streams. The shared LSTM learned an embedding for each station ID and
    combined it with the numeric inputs at every timestep. This gave the model station-specific
    context while sharing a single set of forecasting weights across streams. Forecast errors
    supplied the anomaly scores.
  </p>
  <p>
    With speed and occupancy together, the shared LSTM cut the false alarm rate from
    5.91% to 3.47% and detected incidents about 1.17 minutes sooner on average. Incident
    detection fell from 100.00% to 99.43%. These fold averages describe the evaluated dataset.
  </p>
  <div class="case-study__table">
    <table>
      <caption>Speed and occupancy as inputs</caption>
      <thead>
        <tr><th scope="col">Metric</th><th scope="col">Per-stream LSTM</th><th scope="col">Shared LSTM</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">Detection rate</th><td>100.00%</td><td>99.43%</td></tr>
        <tr><th scope="row">False alarm rate</th><td>5.91%</td><td>3.47%</td></tr>
        <tr><th scope="row">Mean time to detection</th><td>2.03 min</td><td>0.86 min</td></tr>
      </tbody>
    </table>
  </div>
</section>
`;export{a as default};
