import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'profile' | 'bookings' | 'settings'>('profile');
  const [isEditing, setIsEditing] = useState(false);
  
  // Mock user data
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1990-05-15',
    gender: 'male',
    nationality: 'US',
    passportNumber: 'AB1234567',
    passportExpiry: '2028-12-31',
    address: '123 Main Street, New York, NY 10001',
    emergencyContact: {
      name: 'Jane Doe',
      relationship: 'Spouse',
      phone: '+1 (555) 987-6543'
    }
  });

  // Mock booking history
  const bookingHistory = [
    {
      id: 'BK20231215001',
      flight: 'AI 101',
      route: 'DEL → BOM',
      date: '2023-12-20',
      status: 'Confirmed',
      passengers: 2,
      amount: 17998,
      class: 'Economy'
    },
    {
      id: 'BK20231122002',
      flight: '6E 567',
      route: 'BOM → DEL',
      date: '2023-11-25',
      status: 'Completed',
      passengers: 1,
      amount: 7599,
      class: 'Economy'
    },
    {
      id: 'BK20231018003',
      flight: 'UK 945',
      route: 'DEL → MAA',
      date: '2023-10-30',
      status: 'Completed',
      passengers: 3,
      amount: 32997,
      class: 'Business'
    }
  ];

  const containerStyles: React.CSSProperties = {
    padding: '100px 20px 60px',
    backgroundColor: '#f8f9fa',
    minHeight: '100vh'
  };

  const contentStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto'
  };

  const headerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    marginBottom: '30px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)'
  };

  const avatarStyles: React.CSSProperties = {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    backgroundColor: '#0071c2',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '48px',
    fontWeight: 'bold'
  };

  const userInfoStyles: React.CSSProperties = {
    flex: 1
  };

  const userNameStyles: React.CSSProperties = {
    fontSize: '32px',
    fontWeight: '700',
    color: '#003580',
    marginBottom: '10px'
  };

  const userEmailStyles: React.CSSProperties = {
    fontSize: '18px',
    color: '#666',
    marginBottom: '20px'
  };

  const badgeStyles: React.CSSProperties = {
    display: 'inline-block',
    backgroundColor: '#28a745',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '14px',
    fontWeight: '600'
  };

  const tabContainerStyles: React.CSSProperties = {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '10px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
  };

  const tabButtonStyles: React.CSSProperties = {
    padding: '15px 30px',
    borderRadius: '8px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    flex: 1,
    transition: 'all 0.3s ease'
  };

  const activeTabStyles: React.CSSProperties = {
    backgroundColor: '#0071c2',
    color: 'white'
  };

  const inactiveTabStyles: React.CSSProperties = {
    backgroundColor: 'transparent',
    color: '#666'
  };

  const tabContentStyles: React.CSSProperties = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)'
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontSize: '24px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const formStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px'
  };

  const formGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '25px'
  };

  const inputGroupStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column'
  };

  const labelStyles: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  };

  const inputStyles: React.CSSProperties = {
    padding: '12px 15px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '16px',
    backgroundColor: '#f8f9fa'
  };

  const selectStyles: React.CSSProperties = {
    ...inputStyles,
    backgroundColor: '#f8f9fa'
  };

  const actionButtonsStyles: React.CSSProperties = {
    display: 'flex',
    gap: '20px',
    marginTop: '40px'
  };

  const buttonStyles: React.CSSProperties = {
    padding: '14px 30px',
    borderRadius: '6px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  // Booking History Table Styles
  const tableStyles: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse'
  };

  const tableHeaderStyles: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    padding: '15px',
    textAlign: 'left',
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
    borderBottom: '2px solid #e0e0e0'
  };

  const tableCellStyles: React.CSSProperties = {
    padding: '15px',
    borderBottom: '1px solid #eee',
    fontSize: '14px',
    color: '#333'
  };

  const statusBadgeStyles = (status: string): React.CSSProperties => ({
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    backgroundColor: status === 'Confirmed' ? '#d1fae5' : 
                    status === 'Completed' ? '#dbeafe' : '#fef3c7',
    color: status === 'Confirmed' ? '#059669' : 
           status === 'Completed' ? '#1d4ed8' : '#d97706'
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleSaveProfile = () => {
    // In real app, save to API
    setIsEditing(false);
    // Show success message
    alert('Profile updated successfully!');
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    // Reset form data if needed
  };

  const handleViewBooking = (bookingId: string) => {
    navigate(`/my-bookings/${bookingId}`);
  };

  const getUserInitials = () => {
    return userData.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div style={containerStyles}>
      <div style={contentStyles}>
        {/* Profile Header */}
        <div style={headerStyles}>
          <div style={avatarStyles}>
            {getUserInitials()}
          </div>
          <div style={userInfoStyles}>
            <h1 style={userNameStyles}>{userData.name}</h1>
            <p style={userEmailStyles}>{userData.email}</p>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
              <span style={badgeStyles}>Verified Member</span>
              <span style={{ fontSize: '14px', color: '#666' }}>
                Member since: January 2023
              </span>
            </div>
          </div>
          <button 
            style={{
              padding: '12px 24px',
              backgroundColor: '#0071c2',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
            onClick={() => setIsEditing(true)}
          >
            Edit Profile
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={tabContainerStyles}>
          <button
            style={{
              ...tabButtonStyles,
              ...(activeTab === 'profile' ? activeTabStyles : inactiveTabStyles)
            }}
            onClick={() => setActiveTab('profile')}
          >
            👤 Profile Information
          </button>
          <button
            style={{
              ...tabButtonStyles,
              ...(activeTab === 'bookings' ? activeTabStyles : inactiveTabStyles)
            }}
            onClick={() => setActiveTab('bookings')}
          >
            🎫 Booking History
          </button>
          <button
            style={{
              ...tabButtonStyles,
              ...(activeTab === 'settings' ? activeTabStyles : inactiveTabStyles)
            }}
            onClick={() => setActiveTab('settings')}
          >
            ⚙️ Account Settings
          </button>
        </div>

        {/* Tab Content */}
        <div style={tabContentStyles}>
          {/* Profile Information Tab */}
          {activeTab === 'profile' && (
            <div>
              <h2 style={sectionTitleStyles}>
                <span>Personal Information</span>
                {!isEditing && (
                  <button 
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#0071c2',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                    onClick={() => setIsEditing(true)}
                  >
                    Edit Information
                  </button>
                )}
              </h2>
              
              <form style={formStyles}>
                <div style={formGridStyles}>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>👤 Full Name</label>
                    <input
                      type="text"
                      style={inputStyles}
                      value={userData.name}
                      onChange={(e) => setUserData({...userData, name: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>📧 Email Address</label>
                    <input
                      type="email"
                      style={inputStyles}
                      value={userData.email}
                      disabled
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>📱 Phone Number</label>
                    <input
                      type="tel"
                      style={inputStyles}
                      value={userData.phone}
                      onChange={(e) => setUserData({...userData, phone: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>🎂 Date of Birth</label>
                    <input
                      type="date"
                      style={inputStyles}
                      value={userData.dateOfBirth}
                      onChange={(e) => setUserData({...userData, dateOfBirth: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>⚧ Gender</label>
                    <select
                      style={selectStyles}
                      value={userData.gender}
                      onChange={(e) => setUserData({...userData, gender: e.target.value})}
                      disabled={!isEditing}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>🌍 Nationality</label>
                    <select
                      style={selectStyles}
                      value={userData.nationality}
                      onChange={(e) => setUserData({...userData, nationality: e.target.value})}
                      disabled={!isEditing}
                    >
                      <option value="US">United States</option>
                      <option value="IN">India</option>
                      <option value="UK">United Kingdom</option>
                      <option value="CA">Canada</option>
                      <option value="AU">Australia</option>
                    </select>
                  </div>
                </div>

                <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '40px 0 20px' }}>
                  Passport Information
                </h3>
                <div style={formGridStyles}>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>📄 Passport Number</label>
                    <input
                      type="text"
                      style={inputStyles}
                      value={userData.passportNumber}
                      onChange={(e) => setUserData({...userData, passportNumber: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>📅 Passport Expiry</label>
                    <input
                      type="date"
                      style={inputStyles}
                      value={userData.passportExpiry}
                      onChange={(e) => setUserData({...userData, passportExpiry: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <h3 style={{ fontSize: '20px', fontWeight: '600', margin: '40px 0 20px' }}>
                  Address & Emergency Contact
                </h3>
                <div style={formGridStyles}>
                  <div style={{ ...inputGroupStyles, gridColumn: 'span 2' }}>
                    <label style={labelStyles}>🏠 Address</label>
                    <input
                      type="text"
                      style={inputStyles}
                      value={userData.address}
                      onChange={(e) => setUserData({...userData, address: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>🆘 Emergency Contact Name</label>
                    <input
                      type="text"
                      style={inputStyles}
                      value={userData.emergencyContact.name}
                      onChange={(e) => setUserData({
                        ...userData, 
                        emergencyContact: {...userData.emergencyContact, name: e.target.value}
                      })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>Relationship</label>
                    <input
                      type="text"
                      style={inputStyles}
                      value={userData.emergencyContact.relationship}
                      onChange={(e) => setUserData({
                        ...userData, 
                        emergencyContact: {...userData.emergencyContact, relationship: e.target.value}
                      })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div style={inputGroupStyles}>
                    <label style={labelStyles}>📱 Emergency Phone</label>
                    <input
                      type="tel"
                      style={inputStyles}
                      value={userData.emergencyContact.phone}
                      onChange={(e) => setUserData({
                        ...userData, 
                        emergencyContact: {...userData.emergencyContact, phone: e.target.value}
                      })}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                {isEditing && (
                  <div style={actionButtonsStyles}>
                    <button 
                      type="button"
                      style={{
                        ...buttonStyles,
                        backgroundColor: '#0071c2',
                        color: 'white'
                      }}
                      onClick={handleSaveProfile}
                    >
                      Save Changes
                    </button>
                    <button 
                      type="button"
                      style={{
                        ...buttonStyles,
                        backgroundColor: 'transparent',
                        border: '2px solid #dc3545',
                        color: '#dc3545'
                      }}
                      onClick={handleCancelEdit}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </form>
            </div>
          )}

          {/* Booking History Tab */}
          {activeTab === 'bookings' && (
            <div>
              <h2 style={sectionTitleStyles}>
                <span>Booking History</span>
                <span style={{ fontSize: '16px', color: '#666', fontWeight: 'normal' }}>
                  Total: {bookingHistory.length} bookings
                </span>
              </h2>
              
              <table style={tableStyles}>
                <thead>
                  <tr>
                    <th style={tableHeaderStyles}>Booking ID</th>
                    <th style={tableHeaderStyles}>Flight & Route</th>
                    <th style={tableHeaderStyles}>Date</th>
                    <th style={tableHeaderStyles}>Passengers</th>
                    <th style={tableHeaderStyles}>Class</th>
                    <th style={tableHeaderStyles}>Amount</th>
                    <th style={tableHeaderStyles}>Status</th>
                    <th style={tableHeaderStyles}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookingHistory.map((booking) => (
                    <tr key={booking.id}>
                      <td style={tableCellStyles}>
                        <div style={{ fontWeight: '600', color: '#0071c2' }}>
                          {booking.id}
                        </div>
                      </td>
                      <td style={tableCellStyles}>
                        <div style={{ fontWeight: '600' }}>{booking.flight}</div>
                        <div style={{ fontSize: '12px', color: '#666' }}>{booking.route}</div>
                      </td>
                      <td style={tableCellStyles}>{booking.date}</td>
                      <td style={tableCellStyles}>{booking.passengers}</td>
                      <td style={tableCellStyles}>{booking.class}</td>
                      <td style={tableCellStyles}>
                        <div style={{ fontWeight: '600', color: '#28a745' }}>
                          {formatCurrency(booking.amount)}
                        </div>
                      </td>
                      <td style={tableCellStyles}>
                        <span style={statusBadgeStyles(booking.status)}>
                          {booking.status}
                        </span>
                      </td>
                      <td style={tableCellStyles}>
                        <button 
                          style={{
                            padding: '8px 16px',
                            backgroundColor: '#f8f9fa',
                            border: '1px solid #ddd',
                            borderRadius: '4px',
                            fontSize: '12px',
                            fontWeight: '600',
                            color: '#0071c2',
                            cursor: 'pointer'
                          }}
                          onClick={() => handleViewBooking(booking.id)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {bookingHistory.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#666' }}>
                  <div style={{ fontSize: '48px', marginBottom: '20px' }}>✈️</div>
                  <div style={{ fontSize: '20px', fontWeight: '600', marginBottom: '10px' }}>
                    No bookings yet
                  </div>
                  <p style={{ marginBottom: '30px' }}>
                    Start planning your next trip by searching for flights
                  </p>
                  <button 
                    style={{
                      padding: '12px 30px',
                      backgroundColor: '#0071c2',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '16px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                    onClick={() => navigate('/search-flights')}
                  >
                    Search Flights
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Account Settings Tab */}
          {activeTab === 'settings' && (
            <div>
              <h2 style={sectionTitleStyles}>Account Settings</h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {/* Notification Settings */}
                <div style={{
                  backgroundColor: '#f8f9fa',
                  borderRadius: '10px',
                  padding: '25px'
                }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    🔔 Notification Preferences
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked />
                      <span>Flight status updates</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked />
                      <span>Promotional offers</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input type="checkbox" defaultChecked />
                      <span>Price drop alerts</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input type="checkbox" />
                      <span>Newsletter subscription</span>
                    </label>
                  </div>
                </div>

                {/* Privacy Settings */}
                <div style={{
                  backgroundColor: '#f8f9fa',
                  borderRadius: '10px',
                  padding: '25px'
                }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    🔒 Privacy Settings
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input type="radio" name="privacy" defaultChecked />
                      <span>Public profile</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input type="radio" name="privacy" />
                      <span>Private profile</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                      <input type="radio" name="privacy" />
                      <span>Friends only</span>
                    </label>
                  </div>
                </div>

                {/* Security Settings */}
                <div style={{
                  backgroundColor: '#f8f9fa',
                  borderRadius: '10px',
                  padding: '25px'
                }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    🛡️ Security Settings
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <button 
                      style={{
                        padding: '12px 20px',
                        backgroundColor: 'transparent',
                        border: '1px solid #0071c2',
                        borderRadius: '6px',
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#0071c2',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      🔑 Change Password
                    </button>
                    <button 
                      style={{
                        padding: '12px 20px',
                        backgroundColor: 'transparent',
                        border: '1px solid #0071c2',
                        borderRadius: '6px',
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#0071c2',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      📱 Two-Factor Authentication
                    </button>
                    <button 
                      style={{
                        padding: '12px 20px',
                        backgroundColor: 'transparent',
                        border: '1px solid #0071c2',
                        borderRadius: '6px',
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#0071c2',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      📧 Email Notifications
                    </button>
                  </div>
                </div>

                {/* Danger Zone */}
                <div style={{
                  backgroundColor: '#fff3f3',
                  borderRadius: '10px',
                  padding: '25px',
                  border: '1px solid #ffcdd2'
                }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: '#d32f2f' }}>
                    ⚠️ Danger Zone
                  </h3>
                  <p style={{ color: '#666', marginBottom: '20px' }}>
                    These actions are irreversible. Please proceed with caution.
                  </p>
                  <div style={{ display: 'flex', gap: '15px' }}>
                    <button 
                      style={{
                        padding: '12px 20px',
                        backgroundColor: 'transparent',
                        border: '1px solid #dc3545',
                        borderRadius: '6px',
                        fontSize: '16px',
                        fontWeight: '600',
                        color: '#dc3545',
                        cursor: 'pointer'
                      }}
                    >
                      Deactivate Account
                    </button>
                    <button 
                      style={{
                        padding: '12px 20px',
                        backgroundColor: '#dc3545',
                        border: 'none',
                        borderRadius: '6px',
                        fontSize: '16px',
                        fontWeight: '600',
                        color: 'white',
                        cursor: 'pointer'
                      }}
                    >
                      Delete Account
                    </button>
                  </div>
                </div>

                <div style={actionButtonsStyles}>
                  <button 
                    style={{
                      ...buttonStyles,
                      backgroundColor: '#0071c2',
                      color: 'white'
                    }}
                  >
                    Save Settings
                  </button>
                  <button 
                    style={{
                      ...buttonStyles,
                      backgroundColor: 'transparent',
                      border: '2px solid #6c757d',
                      color: '#6c757d'
                    }}
                  >
                    Reset to Default
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;