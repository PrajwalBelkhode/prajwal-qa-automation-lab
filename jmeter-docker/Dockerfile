FROM eclipse-temurin:17-jre

ARG JMETER_VERSION=5.6.3
ENV JMETER_HOME=/opt/apache-jmeter-${JMETER_VERSION}
ENV PATH=$JMETER_HOME/bin:$PATH

RUN curl -fSL --retry 5 --retry-delay 5 --retry-all-errors -o /tmp/jmeter.tgz \
      https://dlcdn.apache.org/jmeter/binaries/apache-jmeter-${JMETER_VERSION}.tgz \
 || curl -fSL --retry 5 --retry-delay 5 --retry-all-errors -o /tmp/jmeter.tgz \
      https://archive.apache.org/dist/jmeter/binaries/apache-jmeter-${JMETER_VERSION}.tgz ; \
    tar -xzf /tmp/jmeter.tgz -C /opt && rm /tmp/jmeter.tgz

COPY entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

WORKDIR /jmeter
ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
