<template>
  <div>
    <div class="privacy-container">
      <h1 class="title">{{ $t('message.PoliciesTitle') }}</h1>
      <p class="section-title">{{ $t('message.PoliciesSubTitle') }}</p>
      <p>
        {{ $t('message.PoliciesContent1') }}
      </p>
      <p class="section-title">{{ $t('message.PoliciesSubTitle2') }}</p>
      <p>
        {{ $t('message.PoliciesContent2') }}
      </p>
      <p class="section-title">{{ $t('message.PoliciesSubTitle3') }}</p>
      <p>
        {{ $t('message.PoliciesContent3') }}
      </p>
      <p class="section-title">{{ $t('message.PoliciesSubTitle4') }}</p>
      <p>
        {{ $t('message.PoliciesContent4') }}
      </p>
      <p class="section-title">{{ $t('message.PoliciesSubTitle5') }}</p>
      <p>
        {{ $t('message.PoliciesContent5') }}
      </p>
      <p class="section-title">{{ $t('message.PoliciesSubTitle6') }}</p>
      <p>
        {{ $t('message.PoliciesContent6') }}
      </p>
      <p class="section-title">{{ $t('message.PoliciesSubTitle7') }}</p>
      <p>
        {{ $t('message.PoliciesContent7') }}
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PrivacyPolicy',
};
</script>

<style scoped>
.privacy-container {
padding: 30px;
margin: 0 auto;
max-width: 800px;
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
color: #2c3e50;
background-color: #f9f9f9;
margin-top: 120px;
border-radius: 8px; /* Rounded corners */
box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); /* Soft shadow */
border: 1px solid #e0e0e0; /* Light border */
transition: box-shadow 0.3s ease;
}

.privacy-container:hover {
box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15); /* Shadow on hover */
}

.title {
text-align: center;
font-size: 32px;
margin-top: 20px;
color: #34495e;
letter-spacing: 1px;
font-weight: 600;
}

.section-title {
font-weight: bold;
text-decoration: underline;
font-size: 22px;
margin-top: 30px;
margin-bottom: 15px;
color: black;
}

p {
font-size: 17px;
line-height: 1.8;
color: #555;
margin-bottom: 15px;
}

a {
color: #3498db;
text-decoration: none;
font-weight: bold;
transition: color 0.3s ease;
}

a:hover {
color: #1abc9c;
}

@media (max-width: 768px) {
.title {
  font-size: 28px;
}

.section-title {
  font-size: 20px;
}

p {
  font-size: 15px;
}
}

@media (max-width: 480px) {
.title {
  font-size: 24px;
  margin-top: 15px;
}

.section-title {
  font-size: 18px;
  margin-top: 15px;
}

p {
  font-size: 14px;
  line-height: 1.6;
}
}

</style>
