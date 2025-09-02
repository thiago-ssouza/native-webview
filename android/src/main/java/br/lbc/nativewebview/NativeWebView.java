package br.lbc.nativewebview;

import com.getcapacitor.Logger;

public class NativeWebView {

    public String echo(String value) {
        Logger.info("Echo", value);
        return value;
    }
}
