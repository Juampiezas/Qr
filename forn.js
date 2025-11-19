
        // Función para mostrar notificaciones
        function showToast(message, type = 'success') {
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            toast.innerHTML = `
                <svg class="icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path d="${type === 'success' ? 'M22 11.08V12a10 10 0 1 1-5.93-9.14' : 'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z'}"></path>
                    ${type === 'success' ? '<polyline points="22 4 12 14.01 9 11.01"></polyline>' : '<line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>'}
                </svg>
                <span>${message}</span>
            `;
            document.body.appendChild(toast);
            setTimeout(() => {
                toast.remove();
            }, 3000);
        }

        // Generar vCard
        function generateVCard(contact) {
            return `BEGIN:VCARD
VERSION:3.0
FN:${contact.nombre}
TEL;TYPE=CELL:${contact.telefono}
EMAIL:${contact.email}
ORG:${contact.empresa}
ADR:;;${contact.direccion};;;;
END:VCARD`;
        }

        // Cargar contactos desde localStorage
        function loadContacts() {
            const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
            renderContacts(contacts);
            updateContactCount(contacts.length);
        }

        // Actualizar contador
        function updateContactCount(count) {
            const countElement = document.getElementById('contactCount');
            countElement.textContent = `${count} ${count === 1 ? 'contacto' : 'contactos'}`;
        }

        // Renderizar contactos
        function renderContacts(contacts) {
            const contactsList = document.getElementById('contactsList');
            
            if (contacts.length === 0) {
                contactsList.innerHTML = `
                    <div class="empty-state">
                        <svg class="icon-lg" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="width: 48px; height: 48px; margin: 0 auto 20px; color: #94a3b8;">
                            <path d="M12 4v4m0 4v4m-4-4h8m-8 0H4m16 0h-4m-4 4v4m0-16V4"></path>
                            <rect x="3" y="3" width="7" height="7" rx="1"></rect>
                            <rect x="14" y="3" width="7" height="7" rx="1"></rect>
                            <rect x="3" y="14" width="7" height="7" rx="1"></rect>
                        </svg>
                        <p style="color: #64748b;">
                            No hay contactos guardados aún.<br>
                            Crea tu primer contacto usando el formulario.
                        </p>
                    </div>
                `;
                return;
            }

            contactsList.innerHTML = '<div class="contacts-list"></div>';
            const listContainer = contactsList.querySelector('.contacts-list');

            contacts.forEach(contact => {
                const contactCard = document.createElement('div');
                contactCard.className = 'contact-card';
                contactCard.innerHTML = `
                    <div class="contact-header">
                        <h3 class="contact-name">
                            <svg class="icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            ${contact.nombre}
                        </h3>
                        <button class="btn btn-danger" onclick="deleteContact('${contact.id}')">
                            <svg class="icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>

                    <div class="contact-info">
                        ${contact.telefono ? `
                        <div class="info-item">
                            <svg class="icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                            <span>${contact.telefono}</span>
                        </div>
                        ` : ''}
                        ${contact.email ? `
                        <div class="info-item">
                            <svg class="icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                            <span>${contact.email}</span>
                        </div>
                        ` : ''}
                        ${contact.empresa ? `
                        <div class="info-item">
                            <svg class="icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                            <span>${contact.empresa}</span>
                        </div>
                        ` : ''}
                        ${contact.direccion ? `
                        <div class="info-item">
                            <svg class="icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>${contact.direccion}</span>
                        </div>
                        ` : ''}
                    </div>

                    <div class="qr-container">
                        <div class="qr-box" id="qr-${contact.id}"></div>
                        <p class="qr-text">
                            Escanea este código QR para guardar el contacto en tu celular
                        </p>
                        <button class="btn btn-secondary" onclick="downloadQR('${contact.id}', '${contact.nombre}')">
                            <svg class="icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="display: inline; vertical-align: middle; margin-right: 8px;">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Descargar QR
                        </button>
                    </div>
                `;

                listContainer.appendChild(contactCard);

                // Generar QR
                const vCardData = generateVCard(contact);
                new QRCode(document.getElementById(`qr-${contact.id}`), {
                    text: vCardData,
                    width: 200,
                    height: 200,
                    colorDark: "#000000",
                    colorLight: "#ffffff",
                    correctLevel: QRCode.CorrectLevel.H
                });
            });
        }

        // Manejar envío del formulario
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                id: Date.now().toString(),
                nombre: document.getElementById('nombre').value,
                telefono: document.getElementById('telefono').value,
                email: document.getElementById('email').value,
                empresa: document.getElementById('empresa').value,
                direccion: document.getElementById('direccion').value,
                createdAt: new Date().toISOString()
            };

            // Guardar en localStorage
            const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
            contacts.push(formData);
            localStorage.setItem('contacts', JSON.stringify(contacts));

            // Limpiar formulario
            this.reset();

            // Actualizar vista
            loadContacts();

            // Mostrar notificación
            showToast('Contacto guardado exitosamente');
        });

        // Eliminar contacto
        function deleteContact(id) {
            const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
            const updatedContacts = contacts.filter(c => c.id !== id);
            localStorage.setItem('contacts', JSON.stringify(updatedContacts));
            loadContacts();
            showToast('Contacto eliminado');
        }

        // Descargar QR
        function downloadQR(contactId, contactName) {
            const qrElement = document.querySelector(`#qr-${contactId} canvas`);
            if (qrElement) {
                const url = qrElement.toDataURL('image/png');
                const link = document.createElement('a');
                link.download = `qr-${contactName.replace(/\s+/g, '-')}.png`;
                link.href = url;
                link.click();
                showToast('Código QR descargado');
            }
        }

        // Cargar contactos al inicio
        loadContacts();
 