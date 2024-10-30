import axios from 'axios';
import YourClass from './YourClassFile';

jest.mock('axios');

describe('sendDataToServer', () => {
  let instance;

  beforeEach(() => {
    instance = new YourClass();
    instance.showPopupMessage = jest.fn();
    global.sessionStorage = {
      getItem: jest.fn().mockReturnValue('mocked_token'),
    };
    global.window = {
      location: { href: 'http://mocked-location.com' },
    };
  });

  test('should show "No data to send." when jsonContent is empty', async () => {
    await instance.sendDataToServer(null);
    expect(instance.showPopupMessage).toHaveBeenCalledWith('No data to send.');
  });

  test('should send correct data when jsonContent is valid', async () => {
    const jsonContent = [
      { key: 'client_id', value: 'mocked_client_id' },
      { key: 'project_id', value: 'mocked_project_id' },
      { key: 'auth_uri', value: 'mocked_auth_uri' },
      { key: 'token_uri', value: 'mocked_token_uri' },
      { key: 'auth_provider_x509_cert_url', value: 'mocked_cert_url' },
      { key: 'client_secret', value: 'mocked_client_secret' },
    ];
    const response = { data: {} };
    axios.post.mockResolvedValue(response);

    await instance.sendDataToServer(jsonContent);

    expect(axios.post).toHaveBeenCalledWith(
      instance.serverUrl + '/components/gmail/connect',
      {
        client_id: 'mocked_client_id',
        project_id: 'mocked_project_id',
        auth_uri: 'mocked_auth_uri',
        token_uri: 'mocked_token_uri',
        auth_provider_x509_cert_url: 'mocked_cert_url',
        client_secret: 'mocked_client_secret',
        redirect_uris: [instance.serverUrl + '/oauth2callback'],
        urlfront: global.window.location.href,
      },
      {
        headers: {
          Authorization: `Bearer mocked_token`,
          'Content-Type': 'application/json',
        },
      }
    );
    expect(instance.showPopupMessage).toHaveBeenCalledWith('Data sent successfully!');
  });

  test('should redirect when response contains authUrl', async () => {
    const jsonContent = [
      { key: 'client_id', value: 'mocked_client_id' },
      { key: 'project_id', value: 'mocked_project_id' },
      { key: 'auth_uri', value: 'mocked_auth_uri' },
      { key: 'token_uri', value: 'mocked_token_uri' },
      { key: 'auth_provider_x509_cert_url', value: 'mocked_cert_url' },
      { key: 'client_secret', value: 'mocked_client_secret' },
    ];
    const response = { data: { authUrl: 'http://mocked-auth-url.com' } };
    axios.post.mockResolvedValue(response);

    await instance.sendDataToServer(jsonContent);

    expect(global.window.location.href).toBe('http://mocked-auth-url.com');
  });

  test('should show "Failed to send data to the server." on error', async () => {
    const jsonContent = [
      { key: 'client_id', value: 'mocked_client_id' },
      { key: 'project_id', value: 'mocked_project_id' },
      { key: 'auth_uri', value: 'mocked_auth_uri' },
      { key: 'token_uri', value: 'mocked_token_uri' },
      { key: 'auth_provider_x509_cert_url', value: 'mocked_cert_url' },
      { key: 'client_secret', value: 'mocked_client_secret' },
    ];
    axios.post.mockRejectedValue(new Error('Server error'));

    await instance.sendDataToServer(jsonContent);

    expect(instance.showPopupMessage).toHaveBeenCalledWith('Failed to send data to the server.');
  });
});
